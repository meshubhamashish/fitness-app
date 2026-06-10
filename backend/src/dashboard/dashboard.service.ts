import { Injectable } from '@nestjs/common';
import { FoodLogService } from '../food-log/food-log.service';
import { ExerciseLogService } from '../exercise-log/exercise-log.service';
import { UsersService } from '../users/users.service';
import { DEFAULT_USER_ID, today } from '../common/date.util';

export interface DashboardSummary {
  userId: string;
  date: string;
  caloriesConsumed: number;
  caloriesBurned: number;
  netCalories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  goalCalories: number;
  exerciseSessions: number;
  foodEntries: number;
  status: string;
}

const round = (n: number) => Math.round(n * 10) / 10;

@Injectable()
export class DashboardService {
  constructor(
    private readonly foodLog: FoodLogService,
    private readonly exerciseLog: ExerciseLogService,
    private readonly users: UsersService,
  ) {}

  summary(userId?: string, date?: string): DashboardSummary {
    const uid = userId || DEFAULT_USER_ID;
    const day = date || today();

    const foods = this.foodLog.find(uid, day);
    const exercises = this.exerciseLog.find(uid, day);

    const caloriesConsumed = round(
      foods.reduce((sum, f) => sum + f.calories, 0),
    );
    const caloriesBurned = exercises.reduce(
      (sum, e) => sum + e.caloriesBurned,
      0,
    );
    const protein = round(foods.reduce((s, f) => s + f.protein, 0));
    const carbs = round(foods.reduce((s, f) => s + f.carbs, 0));
    const fat = round(foods.reduce((s, f) => s + f.fat, 0));
    const fiber = round(foods.reduce((s, f) => s + f.fiber, 0));

    const netCalories = round(caloriesConsumed - caloriesBurned);

    let goalCalories = 2200;
    try {
      goalCalories = this.users.findOne(uid).goalCalories;
    } catch {
      /* fall back to default goal */
    }

    return {
      userId: uid,
      date: day,
      caloriesConsumed,
      caloriesBurned,
      netCalories,
      protein,
      carbs,
      fat,
      fiber,
      goalCalories,
      exerciseSessions: exercises.length,
      foodEntries: foods.length,
      status: this.statusMessage(netCalories, goalCalories, caloriesBurned),
    };
  }

  private statusMessage(
    net: number,
    goal: number,
    burned: number,
  ): string {
    if (net === 0 && burned === 0) {
      return '🍽️ Start logging your meals and workouts for today!';
    }
    const diff = net - goal;
    if (diff <= -500) {
      return '🔥 Big calorie deficit today — great for fat loss. Make sure you eat enough!';
    }
    if (diff < 0) {
      return '✅ You are under your calorie goal. Nice work staying on track!';
    }
    if (diff <= 200) {
      return '🎯 Right around your goal — balanced day!';
    }
    return '⚠️ Over your calorie goal. Consider a walk or lighter dinner.';
  }
}
