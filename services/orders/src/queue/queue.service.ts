import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Queue } from 'bullmq';

export const EMAIL_QUEUE = 'order-emails';

export function redisConnection() {
  const url = new URL(process.env.REDIS_URL || 'redis://localhost:6379');
  return { host: url.hostname, port: Number(url.port) || 6379 };
}

@Injectable()
export class QueueService implements OnModuleDestroy {
  private queue = new Queue(EMAIL_QUEUE, { connection: redisConnection() });

  async orderPlaced(orderId: number, email: string) {
    await this.queue.add('confirmation', { orderId, email }, { attempts: 5, backoff: { type: 'exponential', delay: 2000 }, removeOnComplete: 100 });
  }

  async onModuleDestroy() {
    await this.queue.close();
  }
}
