import { Module } from '@nestjs/common';
import { ExerciseLogController } from './exercise-log.controller';
import { ExerciseLogService } from './exercise-log.service';
import { ExercisesModule } from '../exercises/exercises.module';

@Module({
  imports: [ExercisesModule],
  controllers: [ExerciseLogController],
  providers: [ExerciseLogService],
  exports: [ExerciseLogService],
})
export class ExerciseLogModule {}
