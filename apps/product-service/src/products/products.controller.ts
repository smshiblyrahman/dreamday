import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  list(
    @Query('category') category?: string,
    @Query('storeId') storeId?: string,
    @Query('minPrice') minPrice?: string,
    @Query('maxPrice') maxPrice?: string,
    @Query('inStock') inStock?: string,
    @Query('cursor') cursor?: string,
    @Query('limit') limit?: string,
    @Query('sort') sort?: string,
  ) {
    return this.products.findAll({
      category,
      storeId,
      minPrice: minPrice ? Number(minPrice) : undefined,
      maxPrice: maxPrice ? Number(maxPrice) : undefined,
      inStock: inStock === 'true',
      cursor,
      limit: limit ? Number(limit) : undefined,
      sort,
    });
  }

  @Get('featured')
  featured(@Query('limit') limit?: string) {
    return this.products.getFeatured(limit ? Number(limit) : undefined);
  }

  @Get(':slug')
  bySlug(@Param('slug') slug: string, @Query('storeId') storeId?: string) {
    return this.products.findBySlug(slug, storeId);
  }
}
