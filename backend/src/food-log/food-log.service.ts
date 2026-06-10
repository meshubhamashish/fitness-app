import { Injectable, NotFoundException } from '@nestjs/common';
import { v4 as uuid } from 'uuid';
import { JsonStorageService } from '../storage/json-storage.service';
import { FoodsService } from '../foods/foods.service';
import { CreateFoodLogDto } from './dto/food-log.dto';
import { DEFAULT_USER_ID, today } from '../common/date.util';

const COLLECTION = 'food-log';

export interface FoodLogEntry {
  id: string;
  userId: string;
  date: string;
  foodId: string;
  foodName: string;
  serving: string;
  quantity: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  createdAt: string;
}

const round = (n: number) => Math.round(n * 10) / 10;

@Injectable()
export class FoodLogService {
  constructor(
    private readonly storage: JsonStorageService,
    private readonly foodsService: FoodsService,
  ) {}

  find(userId?: string, date?: string): FoodLogEntry[] {
    const uid = userId || DEFAULT_USER_ID;
    return this.storage
      .getAll<FoodLogEntry>(COLLECTION)
      .filter((e) => e.userId === uid && (!date || e.date === date));
  }

  create(dto: CreateFoodLogDto): FoodLogEntry {
    const food = this.foodsService.findOne(dto.foodId); // throws if missing
    const q = dto.quantity;

    const entry: FoodLogEntry = {
      id: uuid(),
      userId: dto.userId || DEFAULT_USER_ID,
      date: dto.date || today(),
      foodId: food.id,
      foodName: food.name,
      serving: food.serving,
      quantity: q,
      calories: round(food.calories * q),
      protein: round(food.protein * q),
      carbs: round(food.carbs * q),
      fat: round(food.fat * q),
      fiber: round((food.fiber ?? 0) * q),
      sugar: round((food.sugar ?? 0) * q),
      createdAt: new Date().toISOString(),
    };
    return this.storage.create<FoodLogEntry>(COLLECTION, entry);
  }

  remove(id: string): { deleted: boolean } {
    const ok = this.storage.delete(COLLECTION, id);
    if (!ok) throw new NotFoundException(`Food log entry ${id} not found`);
    return { deleted: true };
  }
}
