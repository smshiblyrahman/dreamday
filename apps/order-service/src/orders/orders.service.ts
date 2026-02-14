import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { OrderStatus, PaymentMethod } from '@dreamday/prisma-schema';
import { getCursorLimit, generateShortId } from '@dreamday/shared-utils';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService) {}

  async findForUser(userId: string, cursor?: string, limit?: number) {
    const l = getCursorLimit(limit, 50);
    const items = await this.prisma.order.findMany({
      where: { userId },
      take: l + 1,
      cursor: cursor ? { id: cursor } : undefined,
      orderBy: { createdAt: 'desc' },
      include: {
        items: { include: { product: { select: { name: true, slug: true, thumbnailImage: true } } } },
        address: { select: { area: true, district: true, addressLine1: true } },
        deliverySlot: { select: { label: true } },
      },
    });
    const hasMore = items.length > l;
    const data = hasMore ? items.slice(0, l) : items;
    return {
      data,
      hasMore,
      nextCursor: hasMore ? data[data.length - 1]?.id : null,
    };
  }

  async findById(orderId: string, userId?: string) {
    const where: any = { id: orderId };
    if (userId) where.userId = userId;
    const order = await this.prisma.order.findFirst({
      where,
      include: {
        items: { include: { product: true } },
        address: true,
        deliverySlot: true,
        store: { select: { name: true, phone: true } },
      },
    });
    if (!order) throw new NotFoundException('Order not found');
    return order;
  }

  }
