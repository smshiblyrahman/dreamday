import { Body, Controller, Delete, Get, Param, Post, Put, Req, UseGuards } from '@nestjs/common';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../orders/guards/jwt-auth.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard)
export class CartController {
  constructor(private readonly cart: CartService) {}

  @Get()
  get(@Req() req: { user: { sub: string } }) {
    return this.cart.getCart(req.user.sub);
  }

  @Post('items')
  addItem(
    @Req() req: { user: { sub: string } },
    @Body() body: { productId: string; quantity?: number },
  ) {
    return this.cart.addItem(req.user.sub, body.productId, body.quantity ?? 1);
  }

  @Put('items/:productId')
  updateItem(
    @Req() req: { user: { sub: string } },
    @Param('productId') productId: string,
    @Body() body: { quantity: number },
  ) {
    return this.cart.updateItem(req.user.sub, productId, body.quantity);
  }

  @Delete('items/:productId')
  removeItem(@Req() req: { user: { sub: string } }, @Param('productId') productId: string) {
    return this.cart.removeItem(req.user.sub, productId);
  }

  @Delete()
  clear(@Req() req: { user: { sub: string } }) {
    return this.cart.clear(req.user.sub);
  }
}
