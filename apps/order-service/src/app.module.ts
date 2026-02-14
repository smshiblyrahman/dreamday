import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { OrdersModule } from './orders/orders.module';
import { CartModule } from './cart/cart.module';
import { SlotsModule } from './slots/slots.module';

@Module({
  imports: [PrismaModule, OrdersModule, CartModule, SlotsModule],
})
export class AppModule {}
