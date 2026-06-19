import { Module } from '@nestjs/common';
import { DailyMetricsController } from './daily-metrics.controller';
import { DailyMetricsService } from './daily-metrics.service';
import { StorageModule } from '../storage/storage.module';

@Module({
  imports: [StorageModule],
  controllers: [DailyMetricsController],
  providers: [DailyMetricsService],
  exports: [DailyMetricsService],
})
export class DailyMetricsModule {}
