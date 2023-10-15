import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Worker } from 'bullmq';
import { EMAIL_QUEUE, redisConnection } from './queue.service';

@Injectable()
export class EmailWorker implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(EmailWorker.name);
  private worker?: Worker;

  onModuleInit() {
    if (process.env.QUEUE_ENABLED !== 'true') {
      this.logger.warn('queue disabled, set QUEUE_ENABLED=true');
      return;
    }
    this.worker = new Worker(
      EMAIL_QUEUE,
      async (job) => {
        // TODO: send an actual email (nodemailer + mailhog?)
        this.logger.log(`would email ${job.data.email} about order ${job.data.orderId}`);
      },
      { connection: redisConnection() },
    );
    this.worker.on('failed', (job, err) => this.logger.error(`job ${job?.id} failed: ${err.message}`));
  }

  async onModuleDestroy() {
    await this.worker?.close();
  }
}
