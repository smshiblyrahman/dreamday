import { Body, Controller, Get, Put, Post, Delete, Param, UseGuards, Req } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller()
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: { user: { sub: string } }) {
    return this.usersService.getProfile(req.user.sub);
  }

  @Put('profile')
  @UseGuards(JwtAuthGuard)
  updateProfile(
    @Req() req: { user: { sub: string } },
    @Body() body: { name?: string; email?: string; avatar?: string },
  ) {
    return this.usersService.updateProfile(req.user.sub, body);
  }

  @Get('addresses')
  @UseGuards(JwtAuthGuard)
  getAddresses(@Req() req: { user: { sub: string } }) {
    return this.usersService.getAddresses(req.user.sub);
  }

  @Post('addresses')
  @UseGuards(JwtAuthGuard)
  createAddress(
    @Req() req: { user: { sub: string } },
    @Body()
    body: {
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
    },
  ) {
    return this.usersService.createAddress(req.user.sub, body);
  }

  @Put('addresses/:id')
  @UseGuards(JwtAuthGuard)
  updateAddress(
    @Req() req: { user: { sub: string } },
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.usersService.updateAddress(req.user.sub, id, body as any);
  }

  @Delete('addresses/:id')
  @UseGuards(JwtAuthGuard)
  deleteAddress(@Req() req: { user: { sub: string } }, @Param('id') id: string) {
    return this.usersService.deleteAddress(req.user.sub, id);
  }

  @Put('addresses/:id/default')
  @UseGuards(JwtAuthGuard)
  setDefaultAddress(@Req() req: { user: { sub: string } }, @Param('id') id: string) {
    return this.usersService.setDefaultAddress(req.user.sub, id);
  }
}