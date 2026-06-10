import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStorageService } from '../storage/json-storage.service';
import { Exercise } from '../seed/exercises.seed';
import { CreateExerciseDto } from './dto/exercise.dto';

const COLLECTION = 'exercises';

@Injectable()
export class ExercisesService {
  constructor(private readonly storage: JsonStorageService) {}

  findAll(category?: string): Exercise[] {
    const all = this.storage.getAll<Exercise>(COLLECTION);
    if (category) {
      return all.filter(
        (e) => e.category.toLowerCase() === category.toLowerCase(),
      );
    }
    return all;
  }

  findOne(id: string): Exercise {
    const ex = this.storage.getById<Exercise>(COLLECTION, id);
    if (!ex) throw new NotFoundException(`Exercise ${id} not found`);
    return ex;
  }

  create(dto: CreateExerciseDto): Exercise {
    const met = dto.metValue;
    const exercise: Exercise = {
      id: uuid(),
      name: dto.name,
      category: dto.category,
      metValue: met,
      // default caloriesPer30Min derived from MET for a 70kg person
      caloriesPer30Min: dto.caloriesPer30Min ?? Math.round(met * 70 * 0.5),
      description: dto.description ?? '',
      musclesWorked: dto.musclesWorked ?? [],
      difficulty: dto.difficulty ?? 'Beginner',
      benefits: dto.benefits ?? [],
    };
    return this.storage.create<Exercise>(COLLECTION, exercise);
  }
}
