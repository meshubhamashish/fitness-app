import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStorageService } from '../storage/json-storage.service';
import { ExercisesService } from '../exercises/exercises.service';
import { CreateExerciseLogDto } from './dto/exercise-log.dto';
import { DEFAULT_USER_ID, today } from '../common/date.util';

const COLLECTION = 'exercise-log';

export interface ExerciseLogEntry {
  id: string;
  userId: string;
  date: string;
  exerciseId: string;
  exerciseName: string;
  category: string;
  durationMinutes: number;
  weight: number;
  metValue: number;
  caloriesBurned: number;
  createdAt: string;
}

@Injectable()
export class ExerciseLogService {
  constructor(
    private readonly storage: JsonStorageService,
    private readonly exercisesService: ExercisesService,
  ) {}

  find(userId?: string, date?: string): ExerciseLogEntry[] {
    const uid = userId || DEFAULT_USER_ID;
    return this.storage
      .getAll<ExerciseLogEntry>(COLLECTION)
      .filter((e) => e.userId === uid && (!date || e.date === date));
  }

  /** Resolve the weight to use: explicit > user profile > 70kg default. */
  private resolveWeight(userId: string, weight?: number): number {
    if (weight && weight > 0) return weight;
    const user = this.storage.getById<{ id: string; weight?: number }>(
      'users',
      userId,
    );
    return user?.weight ?? 70;
  }

  create(dto: CreateExerciseLogDto): ExerciseLogEntry {
    const exercise = this.exercisesService.findOne(dto.exerciseId); // throws if missing
    const userId = dto.userId || DEFAULT_USER_ID;
    const weight = this.resolveWeight(userId, dto.weight);
    const hours = dto.durationMinutes / 60;

    // MET formula: Calories = MET × weight(kg) × duration(hours)
    const caloriesBurned = Math.round(exercise.metValue * weight * hours);

    const entry: ExerciseLogEntry = {
      id: uuid(),
      userId,
      date: dto.date || today(),
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      category: exercise.category,
      durationMinutes: dto.durationMinutes,
      weight,
      metValue: exercise.metValue,
      caloriesBurned,
      createdAt: new Date().toISOString(),
    };
    return this.storage.create<ExerciseLogEntry>(COLLECTION, entry);
  }

  remove(id: string): { deleted: boolean } {
    const ok = this.storage.delete(COLLECTION, id);
    if (!ok) throw new NotFoundException(`Exercise log entry ${id} not found`);
    return { deleted: true };
  }
}
