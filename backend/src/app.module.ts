import { Module } from '@nestjs/common';
import { StorageModule } from './storage/storage.module';
import { SeedModule } from './seed/seed.module';
import { FoodsModule } from './foods/foods.module';
import { ExercisesModule } from './exercises/exercises.module';
import { FoodLogModule } from './food-log/food-log.module';
import { ExerciseLogModule } from './exercise-log/exercise-log.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { DailyMetricsModule } from './daily-metrics/daily-metrics.module';

@Module({
  imports: [
    StorageModule,
    SeedModule,
    AuthModule,
    UsersModule,
    FoodsModule,
    ExercisesModule,
    FoodLogModule,
    ExerciseLogModule,
    DashboardModule,
    DailyMetricsModule,
  ],
})
export class AppModule {}
