import { Controller, Get, Param, Query } from '@nestjs/common';
import { SlotsService } from './slots.service';

@Controller('slots')
export class SlotsController {
  constructor(private readonly slots: SlotsService) {}

  @Get(':storeId')
  get(@Param('storeId') storeId: string, @Query('days') days?: string) {
    return this.slots.getByStore(storeId, days ? Number(days) : 3);
  }
}
