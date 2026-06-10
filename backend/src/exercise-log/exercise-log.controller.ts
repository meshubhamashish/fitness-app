import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Query,
} from '@nestjs/common';
import { ExerciseLogService } from './exercise-log.service';
import { CreateExerciseLogDto } from './dto/exercise-log.dto';

@Controller('exercise-log')
export class ExerciseLogController {
  constructor(private readonly exerciseLogService: ExerciseLogService) {}

  // GET /exercise-log?userId=&date=YYYY-MM-DD
  @Get()
  find(@Query('userId') userId?: string, @Query('date') date?: string) {
    return this.exerciseLogService.find(userId, date);
  }

  @Post()
  create(@Body() dto: CreateExerciseLogDto) {
    return this.exerciseLogService.create(dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.exerciseLogService.remove(id);
  }
}
