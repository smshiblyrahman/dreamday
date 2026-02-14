/**
 * DreamDay shared TypeScript types and DTOs
 */
export * from './events/order.events.js';

export interface JwtPayload {
  sub: string;
  role: string;
  storeId?: string;
  zoneId?: string;
  iat: number;
  exp: number;
  jti: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}
