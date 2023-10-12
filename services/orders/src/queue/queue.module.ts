import { Module } from '@nestjs/common';
import { EmailWorker } from './email.worker';
import { QueueService } from './queue.service';

@Module({
  providers: [QueueService, EmailWorker],
  exports: [QueueService],
})
export class QueueModule {}
