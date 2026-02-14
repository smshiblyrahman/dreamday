import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { RedisService } from '../redis/redis.service';

interface JwtPayload {
  sub: string;
  role: string;
  jti?: string;
  storeId?: string;
  zoneId?: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(private readonly redis: RedisService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_ACCESS_SECRET ?? 'dev-secret-change-in-production',
    });
  }

  async validate(payload: JwtPayload) {
    if (payload.jti) {
      const blacklisted = await this.redis.get(`blacklist:${payload.jti}`);
      if (blacklisted) throw new UnauthorizedException('Token has been revoked');
    }
    return {
      sub: payload.sub,
      role: payload.role,
      storeId: payload.storeId,
      zoneId: payload.zoneId,
    };
  }
}
