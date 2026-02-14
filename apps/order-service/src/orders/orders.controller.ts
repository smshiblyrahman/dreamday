import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('orders')
export class OrdersController {
  constructor(private readonly orders: OrdersService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  list(
    @Req() req: { user: { sub: string } },
    @Query('cursor') cursor?: string,
    @Query('limit') limit?: string,
  ) {
    return this.orders.findForUser(req.user.sub, cursor, limit ? Number(limit) : undefined);
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  get(@Req() req: { user: { sub: string } }, @Param('id') id: string) {
    return this.orders.findById(id, req.user.sub);
  }
}
