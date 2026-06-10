import { Module } from '@nestjs/common';
import { FoodLogController } from './food-log.controller';
import { FoodLogService } from './food-log.service';
import { FoodsModule } from '../foods/foods.module';

@Module({
  imports: [FoodsModule],
  controllers: [FoodLogController],
  providers: [FoodLogService],
  exports: [FoodLogService],
})
export class FoodLogModule {}
