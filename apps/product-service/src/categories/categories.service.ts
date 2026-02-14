import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CategoriesService {
  constructor(private readonly prisma: PrismaService) {}

  async getTree() {
    return this.prisma.category.findMany({
      where: { isActive: true, parentId: null },
      include: {
        children: {
          where: { isActive: true },
          include: {
            children: { where: { isActive: true } },
          },
        },
      },
      orderBy: { sortOrder: 'asc' },
    });
  }

  async getBySlug(slug: string) {
    const category = await this.prisma.category.findFirst({
      where: { slug, isActive: true },
      include: {
        children: { where: { isActive: true } },
        products: {
          where: { status: 'ACTIVE', deletedAt: null },
          take: 20,
          include: { brand: { select: { name: true } } },
        },
      },
    });
    if (!category) throw new NotFoundException('Category not found');
    return category;
  }
}
