import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { ProductStatus } from '@dreamday/prisma-schema';
import { getCursorLimit } from '@dreamday/shared-utils';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(params: {
    category?: string;
    storeId?: string;
    minPrice?: number;
    maxPrice?: number;
    inStock?: boolean;
    cursor?: string;
    limit?: number;
    sort?: string;
  }) {
    const limit = getCursorLimit(params.limit, 50);
    const where: any = { status: ProductStatus.ACTIVE, deletedAt: null };
    if (params.category) {
      const cat = await this.prisma.category.findFirst({
        where: { slug: params.category, isActive: true },
      });
      if (cat) where.categoryId = cat.id;
    }
    if (params.minPrice != null) where.basePrice = { ...where.basePrice, gte: params.minPrice };
    if (params.maxPrice != null) where.basePrice = { ...where.basePrice, lte: params.maxPrice };
    if (params.storeId && params.inStock) {
      where.inventory = {
        some: { storeId: params.storeId, quantity: { gt: 0 } },
      };
    }
    const orderBy: any = { createdAt: 'desc' };
    if (params.sort === 'price_asc') orderBy.basePrice = 'asc';
    else if (params.sort === 'price_desc') orderBy.basePrice = 'desc';

    const items = await this.prisma.product.findMany({
      where,
      take: limit + 1,
      cursor: params.cursor ? { id: params.cursor } : undefined,
      orderBy,
      include: {
        category: { select: { id: true, name: true, slug: true } },
        brand: { select: { id: true, name: true } },
        inventory: params.storeId
          ? { where: { storeId: params.storeId }, take: 1 }
          : false,
      },
    });
    const hasMore = items.length > limit;
    const data = hasMore ? items.slice(0, limit) : items;
    return {
      data,
      hasMore,
      nextCursor: hasMore ? data[data.length - 1]?.id : null,
    };
  }

  async findBySlug(slug: string, storeId?: string) {
    const product = await this.prisma.product.findFirst({
      where: { slug, status: ProductStatus.ACTIVE, deletedAt: null },
      include: {
        category: true,
        brand: true,
        inventory: storeId
          ? { where: { storeId }, take: 1 }
          : { take: 5 },
      },
    });
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }

  async getFeatured(limit = 12) {
    return this.prisma.product.findMany({
      where: { status: ProductStatus.ACTIVE, isFeatured: true, deletedAt: null },
      take: limit,
      include: {
        category: { select: { name: true, slug: true } },
        brand: { select: { name: true } },
      },
    });
  }
}
