import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { FoodLogService } from './food-log.service';
import { CreateFoodLogDto } from './dto/food-log.dto';

@Controller('food-log')
export class FoodLogController {
  constructor(private readonly foodLogService: FoodLogService) {}

  // GET /food-log?userId=&date=YYYY-MM-DD
  @Get()
  find(@Query('userId') userId?: string, @Query('date') date?: string) {
    return this.foodLogService.find(userId, date);
  }

  @Post()
  create(@Body() dto: CreateFoodLogDto) {
    return this.foodLogService.create(dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.foodLogService.remove(id);
  }
}
