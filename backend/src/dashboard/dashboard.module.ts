import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { FoodLogModule } from '../food-log/food-log.module';
import { ExerciseLogModule } from '../exercise-log/exercise-log.module';
import { UsersModule } from '../users/users.module';
import { DailyMetricsModule } from '../daily-metrics/daily-metrics.module';

@Module({
  imports: [FoodLogModule, ExerciseLogModule, UsersModule, DailyMetricsModule],
  controllers: [DashboardController],
  providers: [DashboardService],
})
export class DashboardModule {}
