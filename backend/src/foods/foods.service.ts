import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStorageService } from '../storage/json-storage.service';
import { Food } from '../seed/foods.seed';
import { CreateFoodDto, UpdateFoodDto } from './dto/food.dto';

const COLLECTION = 'foods';

@Injectable()
export class FoodsService {
  constructor(private readonly storage: JsonStorageService) {}

  findAll(): Food[] {
    return this.storage.getAll<Food>(COLLECTION);
  }

  findOne(id: string): Food {
    const food = this.storage.getById<Food>(COLLECTION, id);
    if (!food) throw new NotFoundException(`Food ${id} not found`);
    return food;
  }

  create(dto: CreateFoodDto): Food {
    const food: Food = {
      id: uuid(),
      name: dto.name,
      calories: dto.calories,
      protein: dto.protein,
      carbs: dto.carbs,
      fat: dto.fat,
      fiber: dto.fiber ?? 0,
      sugar: dto.sugar ?? 0,
      serving: dto.serving ?? '1 serving',
    };
    return this.storage.create<Food>(COLLECTION, food);
  }

  update(id: string, dto: UpdateFoodDto): Food {
    const updated = this.storage.update<Food>(COLLECTION, id, dto);
    if (!updated) throw new NotFoundException(`Food ${id} not found`);
    return updated;
  }

  remove(id: string): { deleted: boolean } {
    const ok = this.storage.delete(COLLECTION, id);
    if (!ok) throw new NotFoundException(`Food ${id} not found`);
    return { deleted: true };
  }
}
