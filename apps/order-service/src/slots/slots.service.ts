import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SlotsService {
  constructor(private readonly prisma: PrismaService) {}

  async getByStore(storeId: string, days = 3) {
    const slots = await this.prisma.deliverySlot.findMany({
      where: { storeId, isActive: true },
      orderBy: [{ dayOfWeek: 'asc' }, { startTime: 'asc' }],
    });
    const result: { date: string; slots: Array<{ id: string; label: string; available: boolean; remaining: number }> }[] = [];
    for (let d = 0; d < days; d++) {
      const date = new Date();
      date.setDate(date.getDate() + d);
      const dayOfWeek = date.getDay();
      const daySlots = slots.filter((s) => s.dayOfWeek == null || s.dayOfWeek === dayOfWeek);
      result.push({
        date: date.toISOString().slice(0, 10),
        slots: daySlots.map((s) => ({
          id: s.id,
          label: s.label,
          available: s.bookedCount < s.maxOrders,
          remaining: Math.max(0, s.maxOrders - s.bookedCount),
        })),
      });
    }
    return result;
  }
}
