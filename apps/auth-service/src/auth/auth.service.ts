import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserRole } from '@dreamday/prisma-schema';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { normalizeBdPhone, BD_PHONE_REGEX } from '@dreamday/shared-utils';
import * as bcrypt from 'bcrypt';
import { randomInt } from 'crypto';

const OTP_TTL = 300; // 5 min
const OTP_ATTEMPTS_MAX = 5;
const OTP_RATE_KEY = (phone: string) => `otp:rate:${phone}`;
const OTP_RATE_TTL = 600; // 10 min, max 3 OTPs
const OTP_KEY = (phone: string) => `otp:${phone}`;
const REFRESH_EXPIRY_DAYS = 30;
const TOKEN_BLACKLIST = (jti: string) => `blacklist:${jti}`;

interface OtpStored {
  otp: string;
  attempts: number;
}

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly redis: RedisService,
    private readonly jwt: JwtService,
  ) {}

  /**
   * Send OTP to phone. Rate limit: max 3 per 10 min per phone.
   */
  async sendOtp(phone: string): Promise<{ message: string; expiresIn: number }> {
    const normalized = normalizeBdPhone(phone);
    if (!BD_PHONE_REGEX.test(normalized.replace('+', ''))) {
      throw new BadRequestException('Invalid BD phone number');
    }
    const rateKey = OTP_RATE_KEY(normalized);
    const count = await this.redis.get(rateKey);
    const n = count ? parseInt(count, 10) : 0;
    if (n >= 3) {
      throw new BadRequestException('Too many OTP requests. Try again later.');
    }
    const otp = randomInt(100000, 999999).toString();
    await this.redis.setJson<OtpStored>(OTP_KEY(normalized), { otp, attempts: 0 }, OTP_TTL);
    await this.redis.set(rateKey, String(n + 1), OTP_RATE_TTL);
    // In production: send SMS via gateway
    if (process.env.NODE_ENV !== 'production') {
      console.log(`[DEV] OTP for ${normalized}: ${otp}`);
    }
    return { message: 'OTP sent', expiresIn: OTP_TTL };
  }

  /**
   * Verify OTP and login or auto-register. Returns access + refresh tokens and user.
   */
  async verifyOtp(phone: string, otp: string) {
    const normalized = normalizeBdPhone(phone);
    const stored = await this.redis.getJson<OtpStored>(OTP_KEY(normalized));
    if (!stored) throw new UnauthorizedException('OTP expired or invalid');
    if (stored.attempts >= OTP_ATTEMPTS_MAX) {
      await this.redis.del(OTP_KEY(normalized));
      throw new UnauthorizedException('Too many attempts. Request a new OTP.');
    }
    if (stored.otp !== otp) {
      await this.redis.setJson(OTP_KEY(normalized), { ...stored, attempts: stored.attempts + 1 }, OTP_TTL);
      throw new UnauthorizedException('Invalid OTP');
    }
    await this.redis.del(OTP_KEY(normalized));

    let user = await this.prisma.user.findFirst({
      where: { phone: normalized, deletedAt: null },
      include: { addresses: true },
    });
    const isNewUser = !user;
    if (!user) {
      user = await this.prisma.user.create({
        data: {
          phone: normalized,
          role: UserRole.CUSTOMER,
          isPhoneVerified: true,
        },
        include: { addresses: true },
      });
    } else {
      await this.prisma.user.update({
        where: { id: user.id },
        data: { lastLoginAt: new Date() },
      });
    }

    const accessToken = this.generateAccessToken(user.id, user.role);
    const refreshToken = await this.createRefreshToken(user.id);
    return {
      accessToken,
      refreshToken,
      user: this.sanitizeUser(user),
      isNewUser,
    };
  }

  /**
   * Refresh access token using refresh token (one-time use, rotate).
   */
  async refreshToken(refreshToken: string) {
    const session = await this.prisma.userSession.findFirst({
      where: { refreshToken, isValid: true, expiresAt: { gt: new Date() } },
      include: { user: true },
    });
    if (!session) throw new UnauthorizedException('Invalid or expired refresh token');
    await this.prisma.userSession.update({
      where: { id: session.id },
      data: { isValid: false },
    });
    const newAccess = this.generateAccessToken(session.user.id, session.user.role);
    const newRefresh = await this.createRefreshToken(session.user.id);
    return {
      accessToken: newAccess,
      refreshToken: newRefresh,
    };
  }

  /**
   * Logout: blacklist access token and invalidate refresh token(s).
   */
  async logout(accessJti: string | undefined, refreshToken: string, allDevices: boolean) {
    if (accessJti) {
      const decoded = this.jwt.decode(accessJti) as { exp?: number } | null;
      if (decoded?.exp) {
        const ttl = Math.max(1, decoded.exp - Math.floor(Date.now() / 1000));
        await this.redis.set(TOKEN_BLACKLIST(accessJti), '1', ttl);
      }
    }
    if (allDevices) {
      const session = await this.prisma.userSession.findFirst({
        where: { refreshToken },
      });
      if (session) {
        await this.prisma.userSession.updateMany({
          where: { userId: session.userId },
          data: { isValid: false },
        });
      }
    } else {
      await this.prisma.userSession.updateMany({
        where: { refreshToken },
        data: { isValid: false },
      });
    }
    return { message: 'Logged out' };
  }

  /**
   * Admin login with email + password (and optional MFA).
   */
  async adminLogin(email: string, password: string, mfaCode?: string) {
    const user = await this.prisma.user.findFirst({
      where: { email, role: { in: [UserRole.STORE_ADMIN, UserRole.ZONE_ADMIN, UserRole.SUPER_ADMIN] }, deletedAt: null },
      include: { adminProfile: true },
    });
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const adminProfile = await this.prisma.adminProfile.findUnique({
      where: { userId: user.id },
    });
    if (!adminProfile) throw new UnauthorizedException('Invalid credentials');
    // Admin password: use ADMIN_PASSWORD env for dev, or add User.passwordHash / Credentials table in production
    const envPass = process.env.ADMIN_PASSWORD;
    const valid = envPass ? password === envPass : false;
    if (!valid) throw new UnauthorizedException('Invalid credentials');
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });
    const accessToken = this.generateAccessToken(user.id, user.role, adminProfile.storeId ?? undefined, adminProfile.zoneId ?? undefined);
    const refreshToken = await this.createRefreshToken(user.id);
    return {
      accessToken,
      refreshToken,
      user: this.sanitizeUser(user),
    };
  }

  /**
   * Validate JWT and return user. Used by gateway and guards.
   */
  async validateToken(accessToken: string): Promise<{ sub: string; role: string; storeId?: string; zoneId?: string } | null> {
    try {
      const payload = this.jwt.verify(accessToken) as { sub: string; role: string; jti: string; storeId?: string; zoneId?: string };
      const blacklisted = await this.redis.get(TOKEN_BLACKLIST(payload.jti));
      if (blacklisted) return null;
      return { sub: payload.sub, role: payload.role, storeId: payload.storeId, zoneId: payload.zoneId };
    } catch {
      return null;
    }
  }

  /**
   * Get current user by ID (for /me).
   */
  async getMe(userId: string) {
    const user = await this.prisma.user.findFirst({
      where: { id: userId, deletedAt: null },
      include: { addresses: true },
    });
    if (!user) throw new UnauthorizedException('User not found');
    return this.sanitizeUser(user);
  }

  private generateAccessToken(
    userId: string,
    role: UserRole,
    storeId?: string,
    zoneId?: string
  ): string {
    const payload: Record<string, unknown> = {
      sub: userId,
      role,
      storeId: storeId ?? undefined,
      zoneId: zoneId ?? undefined,
      jti: `at-${Date.now()}-${randomInt(1000, 9999)}`,
    };
    return this.jwt.sign(payload, {
      expiresIn: process.env.JWT_ACCESS_EXPIRY ?? '15m',
    });
  }

  private async createRefreshToken(userId: string): Promise<string> {
    const token = `rt-${Date.now()}-${randomInt(100000, 999999)}`;
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + REFRESH_EXPIRY_DAYS);
    await this.prisma.userSession.create({
      data: {
        userId,
        refreshToken: token,
        expiresAt,
      },
    });
    return token;
  }

  private sanitizeUser(user: { id: string; phone: string; email: string | null; name: string | null; avatar: string | null; role: UserRole; status: string; addresses?: unknown[] }) {
    return {
      id: user.id,
      phone: user.phone,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      role: user.role,
      status: user.status,
      addresses: user.addresses ?? [],
    };
  }
}
