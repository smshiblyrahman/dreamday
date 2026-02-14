import { All, Controller, Req, Res } from '@nestjs/common';
import { Request, Response } from 'express';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

const AUTH_SERVICE = process.env.AUTH_SERVICE_URL ?? 'http://localhost:3001';
const USER_SERVICE = process.env.USER_SERVICE_URL ?? 'http://localhost:3002';
const PRODUCT_SERVICE = process.env.PRODUCT_SERVICE_URL ?? 'http://localhost:3003';
const ORDER_SERVICE = process.env.ORDER_SERVICE_URL ?? 'http://localhost:3004';

function getTarget(path: string): string {
  if (path.startsWith('/api/v1/auth')) return AUTH_SERVICE;
  if (path.startsWith('/api/v1/users')) return USER_SERVICE;
  if (path.startsWith('/api/v1/products') || path.startsWith('/api/v1/categories')) return PRODUCT_SERVICE;
  if (path.startsWith('/api/v1/orders') || path.startsWith('/api/v1/cart') || path.startsWith('/api/v1/slots')) return ORDER_SERVICE;
  return AUTH_SERVICE;
}

function stripPrefix(path: string): string {
  return path.replace(/^\/api\/v1/, '') || '/';
}

@Controller()
export class ProxyController {
  constructor(private readonly http: HttpService) {}

  @All('*')
  async proxy(@Req() req: Request, @Res() res: Response) {
    const path = req.path;
    if (path === '/api/v1/health' || path.endsWith('/health')) {
      return res.status(200).json({ status: 'ok', service: 'api-gateway', timestamp: new Date().toISOString() });
    }
    const target = getTarget(path);
    const targetPath = stripPrefix(path) || '/';
    const url = `${target}${targetPath}${req.url.slice(path.length) || ''}`;
    try {
      const response = await firstValueFrom(
        this.http.request({
          method: req.method as any,
          url,
          headers: {
            ...req.headers,
            host: new URL(target).host,
          },
          data: req.body,
          validateStatus: () => true,
        }),
      );
      res.status(response.status).json(response.data);
    } catch (e) {
      res.status(502).json({ statusCode: 502, message: 'Bad Gateway' });
    }
  }
}
