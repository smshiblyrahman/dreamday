import { Injectable, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleDestroy {
  private client: Redis | null = null;

  getClient(): Redis {
    if (!this.client) {
      const url = process.env.REDIS_URL ?? 'redis://localhost:6379';
      this.client = new Redis(url);
    }
    return this.client;
  }

  async get(key: string): Promise<string | null> {
    return this.getClient().get(key);
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (ttlSeconds) await this.getClient().setex(key, ttlSeconds, value);
    else await this.getClient().set(key, value);
  }

  async del(key: string): Promise<void> {
    await this.getClient().del(key);
  }

  async setJson<T>(key: string, value: T, ttlSeconds?: number): Promise<void> {
    const str = JSON.stringify(value);
    if (ttlSeconds) await this.getClient().setex(key, ttlSeconds, str);
    else await this.getClient().set(key, str);
  }

  async getJson<T>(key: string): Promise<T | null> {
    const str = await this.getClient().get(key);
    return str ? (JSON.parse(str) as T) : null;
  }

  async onModuleDestroy() {
    if (this.client) {
      this.client.disconnect();
      this.client = null;
    }
  }
}
