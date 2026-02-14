/**
 * Shared RabbitMQ client with connection pooling, retry, confirm mode, and DLQ support
 */
import amqp, { Channel, Connection, ConsumeMessage, Options } from 'amqplib';

export interface RabbitMQConfig {
  url: string;
  retries?: number;
  retryDelayMs?: number;
}

export class RabbitMQClient {
  private connection: Connection | null = null;
  private channel: Channel | null = null;
  private readonly config: Required<RabbitMQConfig>;
  private connectPromise: Promise<void> | null = null;

  constructor(config: RabbitMQConfig) {
    this.config = {
      url: config.url,
      retries: config.retries ?? 5,
      retryDelayMs: config.retryDelayMs ?? 2000,
    };
  }

  /**
   * Connect with exponential backoff retry
   */
  async connect(url?: string): Promise<void> {
    const u = url ?? this.config.url;
    if (this.connectPromise) return this.connectPromise;
    this.connectPromise = this._connectWithRetry(u);
    return this.connectPromise;
  }

  private async _connectWithRetry(url: string, attempt = 0): Promise<void> {
    try {
      this.connection = await amqp.connect(url);
      this.channel = await this.connection.createConfirmChannel();
      this.connection.on('error', () => this.disconnect());
      this.connection.on('close', () => this.disconnect());
      this.connectPromise = null;
    } catch (err) {
      if (attempt >= this.config.retries) throw err;
      await new Promise((r) => setTimeout(r, this.config.retryDelayMs * Math.pow(2, attempt)));
      return this._connectWithRetry(url, attempt + 1);
    }
  }

  /**
   * Publish message with confirm mode (guaranteed delivery)
   */
  async publish(
    exchange: string,
    routingKey: string,
    message: object,
    options?: Options.Publish
  ): Promise<void> {
    if (!this.channel) await this.connect();
    const payload = Buffer.from(JSON.stringify(message));
    return new Promise((resolve, reject) => {
      this.channel!.publish(exchange, routingKey, payload, options, (err) => {
        if (err) reject(err);
        else resolve();
      });
    });
  }

  /**
   * Subscribe to queue with manual ack
   */
  async subscribe(
    queue: string,
    handler: (msg: ConsumeMessage) => Promise<void>
  ): Promise<void> {
    if (!this.channel) await this.connect();
    await this.channel.consume(
      queue,
      async (msg) => {
        if (!msg) return;
        try {
          await handler(msg);
          this.channel?.ack(msg);
        } catch (e) {
          this.channel?.nack(msg, false, false);
        }
      },
      { noAck: false }
    );
  }

  async createExchange(
    name: string,
    type: 'direct' | 'topic' | 'fanout',
    options?: Options.AssertExchange
  ): Promise<void> {
    if (!this.channel) await this.connect();
    await this.channel.assertExchange(name, type, { durable: true, ...options });
  }

  async createQueue(
    name: string,
    options?: { durable?: boolean; dlx?: string }
  ): Promise<void> {
    if (!this.channel) await this.connect();
    const args: Record<string, unknown> = {};
    if (options?.dlx) args['x-dead-letter-exchange'] = options.dlx;
    await this.channel.assertQueue(name, {
      durable: options?.durable ?? true,
      ...args,
    });
  }

  async bindQueue(queue: string, exchange: string, routingKey: string): Promise<void> {
    if (!this.channel) await this.connect();
    await this.channel.bindQueue(queue, exchange, routingKey);
  }

  async disconnect(): Promise<void> {
    this.connectPromise = null;
    try {
      await this.channel?.close();
    } catch (_) {}
    this.channel = null;
    try {
      await this.connection?.close();
    } catch (_) {}
    this.connection = null;
  }

  isConnected(): boolean {
    return this.connection !== null;
  }
}
