import { Body, Controller, Post, Get, UseGuards, Req } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SendOtpDto } from './dto/send-otp.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { RefreshTokenDto, LogoutDto } from './dto/refresh-token.dto';
import { AdminLoginDto } from './dto/admin-login.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller()
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('send-otp')
  async sendOtp(@Body() dto: SendOtpDto) {
    return this.authService.sendOtp(dto.phone);
  }

  @Post('verify-otp')
  async verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.authService.verifyOtp(dto.phone, dto.otp);
  }

  @Post('refresh-token')
  async refreshToken(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto.refreshToken);
  }

  @Post('logout')
  async logout(
    @Req() req: { headers: { authorization?: string }; body: LogoutDto },
    @Body() dto: LogoutDto,
  ) {
    const bearer = req.headers?.authorization?.replace('Bearer ', '');
    let jti: string | undefined;
    if (bearer) {
      try {
        const payload = this.authService['jwt'].decode(bearer) as { jti?: string } | null;
        jti = payload?.jti;
      } catch (_) {}
    }
    return this.authService.logout(jti, dto.refreshToken, dto.allDevices ?? false);
  }

  @Post('admin/login')
  async adminLogin(@Body() dto: AdminLoginDto) {
    return this.authService.adminLogin(dto.email, dto.password, dto.mfaCode);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async me(@Req() req: { user: { sub: string } }) {
    return this.authService.getMe(req.user.sub);
  }
}
