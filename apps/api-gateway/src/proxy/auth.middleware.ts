import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { JwtService } from '@nestjs/jwt';

export const PUBLIC_PATHS = [
  '/api/v1/auth/send-otp',
  '/api/v1/auth/verify-otp',
  '/api/v1/auth/refresh-token',
  '/api/v1/auth/admin/login',
  '/api/v1/health',
];

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly jwt: JwtService) {}

  use(req: Request, res: Response, next: NextFunction) {
    const path = req.path;
    if (PUBLIC_PATHS.some((p) => path.startsWith(p) || path === p)) {
      return next();
    }
    const auth = req.headers.authorization;
    const token = auth?.startsWith('Bearer ') ? auth.slice(7) : null;
    if (!token) {
      return res.status(401).json({ statusCode: 401, message: 'Unauthorized' });
    }
    try {
      const payload = this.jwt.verify(token);
      (req as any).user = payload;
      next();
    } catch {
      res.status(401).json({ statusCode: 401, message: 'Invalid or expired token' });
    }
  }
}
