import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User } from '@dreamday/prisma-schema';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async getProfile(userId: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
      include: { addresses: { where: { deletedAt: null } } },
    });
    if (!user) throw new NotFoundException('User not found');
    return this.sanitize(user);
  }

  async updateProfile(userId: string, data: { name?: string; email?: string; avatar?: string }) {
    const user = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(data.name !== undefined && { name: data.name }),
        ...(data.email !== undefined && { email: data.email }),
        ...(data.avatar !== undefined && { avatar: data.avatar }),
      },
      include: { addresses: { where: { deletedAt: null } } },
    });
    return this.sanitize(user);
  }

  async getAddresses(userId: string) {
    return this.prisma.address.findMany({
      where: { userId, deletedAt: null },
      orderBy: { isDefault: 'desc' },
    });
  }

  async createAddress(userId: string, data: {
    label?: string;
    recipientName?: string;
    phone?: string;
    addressLine1: string;
    addressLine2?: string;
    area: string;
    district: string;
    division: string;
    postalCode?: string;
    lat?: number;
    lng?: number;
    isDefault?: boolean;
  }) {
    if (data.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }
    return this.prisma.address.create({
      data: { userId, label: data.label ?? 'Home', ...data },
    });
  }

  async updateAddress(userId: string, addressId: string, data: Record<string, unknown>) {
    const addr = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });
    if (!addr) throw new NotFoundException('Address not found');
    if (data.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }
    return this.prisma.address.update({
      where: { id: addressId },
      data,
    });
  }

  async deleteAddress(userId: string, addressId: string) {
    const addr = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });
    if (!addr) throw new NotFoundException('Address not found');
    await this.prisma.address.update({
      where: { id: addressId },
      data: { deletedAt: new Date() },
    });
    return { success: true };
  }

  async setDefaultAddress(userId: string, addressId: string) {
    const addr = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });
    if (!addr) throw new NotFoundException('Address not found');
    await this.prisma.address.updateMany({
      where: { userId },
      data: { isDefault: false },
    });
    await this.prisma.address.update({
      where: { id: addressId },
      data: { isDefault: true },
    });
    return this.prisma.address.findUnique({ where: { id: addressId } });
  }

  private sanitize(user: User & { addresses?: unknown[] }) {
    const { deletedAt, ...rest } = user;
    return rest;
  }
}
