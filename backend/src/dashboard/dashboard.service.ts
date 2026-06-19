import { Injectable } from '@nestjs/common';
import { FoodLogService } from '../food-log/food-log.service';
import { ExerciseLogService } from '../exercise-log/exercise-log.service';
import { UsersService } from '../users/users.service';
import { DailyMetricsService } from '../daily-metrics/daily-metrics.service';
import { DEFAULT_USER_ID, today, getPastDates, getPastMonths } from '../common/date.util';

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
  waterIntake: number;
  sleepHours: number;
  weight: number;
  weightTrend?: 'gaining' | 'losing' | 'stable' | 'insufficient_data';
  weightTrendMessage?: string;
}

const round = (n: number) => Math.round(n * 10) / 10;

@Injectable()
export class DashboardService {
  constructor(
    private readonly foodLog: FoodLogService,
    private readonly exerciseLog: ExerciseLogService,
    private readonly users: UsersService,
    private readonly dailyMetrics: DailyMetricsService,
  ) {}

  summary(userId?: string, date?: string): DashboardSummary {
    const uid = userId || DEFAULT_USER_ID;
    const day = date || today();

    const foods = this.foodLog.find(uid, day);
    const exercises = this.exerciseLog.find(uid, day);
    const metrics = this.dailyMetrics.find(uid, day);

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
    let weight = 70;
    try {
      const user = this.users.findOne(uid);
      goalCalories = user.goalCalories;
      weight = user.weight;
    } catch {
      /* fall back to defaults */
    }

    const waterIntake = metrics?.waterIntake ?? 0;
    const sleepHours = metrics?.sleepHours ?? 0;
    const currentWeight = metrics?.weight ?? weight;

    // Weight trend over last 30 days
    const trendInfo = this.dailyMetrics.getWeightTrend(uid);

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
      waterIntake,
      sleepHours,
      weight: currentWeight,
      weightTrend: trendInfo.trend,
      weightTrendMessage: trendInfo.message,
    };
  }

  report(userId?: string, range?: string, date?: string) {
    const uid = userId || DEFAULT_USER_ID;
    const day = date || today();
    const rangeType = range || 'week'; // 'week' | 'month' | 'year'

    let dates: string[] = [];
    if (rangeType === 'week') {
      dates = getPastDates(day, 7);
    } else if (rangeType === 'month') {
      dates = getPastDates(day, 30);
    } else if (rangeType === 'year') {
      const months = getPastMonths(day, 12);
      const points = months.map((monthStr) => {
        const foodLogs = this.foodLog.find(uid).filter((e) => e.date.startsWith(monthStr));
        const exerciseLogs = this.exerciseLog.find(uid).filter((e) => e.date.startsWith(monthStr));
        const dailyMetrics = this.dailyMetrics.findAllForUser(uid).filter((e) => e.date.startsWith(monthStr));

        const caloriesConsumed = round(foodLogs.reduce((sum, f) => sum + f.calories, 0));
        const caloriesBurned = exerciseLogs.reduce((sum, e) => sum + e.caloriesBurned, 0);
        const waterIntake = dailyMetrics.reduce((sum, m) => sum + m.waterIntake, 0);
        const sleepHours = dailyMetrics.reduce((sum, m) => sum + m.sleepHours, 0);

        const weights = dailyMetrics.filter((m) => m.weight !== undefined && m.weight > 0).map((m) => m.weight!);
        const avgWeight = weights.length > 0 ? round(weights.reduce((sum, w) => sum + w, 0) / weights.length) : 0;

        const countDays = dailyMetrics.length || 1;

        return {
          label: monthStr,
          caloriesConsumed,
          caloriesBurned,
          netCalories: round(caloriesConsumed - caloriesBurned),
          waterIntake: round(waterIntake),
          sleepHours: round(sleepHours / countDays),
          weight: avgWeight || 70,
        };
      });

      const totalCaloriesConsumed = round(points.reduce((sum, p) => sum + p.caloriesConsumed, 0));
      const totalCaloriesBurned = points.reduce((sum, p) => sum + p.caloriesBurned, 0);
      const avgCaloriesConsumed = round(totalCaloriesConsumed / 12);
      const avgCaloriesBurned = round(totalCaloriesBurned / 12);
      const avgNetCalories = round(avgCaloriesConsumed - avgCaloriesBurned);
      const avgWaterIntake = round(points.reduce((sum, p) => sum + p.waterIntake, 0) / 12);
      const avgSleepHours = round(points.reduce((sum, p) => sum + p.sleepHours, 0) / 12);

      const startDate = `${months[0]}-01`;
      const trendInfo = this.dailyMetrics.getWeightTrend(uid, startDate, day);

      return {
        range: 'year',
        startDate,
        endDate: day,
        points,
        summary: {
          totalCaloriesConsumed,
          totalCaloriesBurned,
          avgCaloriesConsumed,
          avgCaloriesBurned,
          avgNetCalories,
          avgWaterIntake,
          avgSleepHours,
          startWeight: trendInfo.startWeight,
          endWeight: trendInfo.endWeight,
          weightChange: trendInfo.change,
          weightTrend: trendInfo.trend,
          weightTrendMessage: trendInfo.message,
        },
      };
    }

    // For Week or Month
    const points = dates.map((dateStr) => {
      const foods = this.foodLog.find(uid, dateStr);
      const exercises = this.exerciseLog.find(uid, dateStr);
      const metrics = this.dailyMetrics.find(uid, dateStr);

      const caloriesConsumed = round(foods.reduce((sum, f) => sum + f.calories, 0));
      const caloriesBurned = exercises.reduce((sum, e) => sum + e.caloriesBurned, 0);

      let weight = metrics?.weight;
      if (!weight || weight <= 0) {
        const allUserMetrics = this.dailyMetrics
          .findAllForUser(uid)
          .filter((m) => m.date <= dateStr && m.weight !== undefined && m.weight > 0)
          .sort((a, b) => b.date.localeCompare(a.date));
        weight = allUserMetrics[0]?.weight;
      }
      if (!weight || weight <= 0) {
        try {
          weight = this.users.findOne(uid).weight;
        } catch {
          weight = 70;
        }
      }

      return {
        label: dateStr,
        caloriesConsumed,
        caloriesBurned,
        netCalories: round(caloriesConsumed - caloriesBurned),
        waterIntake: metrics?.waterIntake ?? 0,
        sleepHours: metrics?.sleepHours ?? 0,
        weight: weight || 70,
      };
    });

    const totalCaloriesConsumed = round(points.reduce((sum, p) => sum + p.caloriesConsumed, 0));
    const totalCaloriesBurned = points.reduce((sum, p) => sum + p.caloriesBurned, 0);
    const numDays = dates.length;
    const avgCaloriesConsumed = round(totalCaloriesConsumed / numDays);
    const avgCaloriesBurned = round(totalCaloriesBurned / numDays);
    const avgNetCalories = round(avgCaloriesConsumed - avgCaloriesBurned);
    const avgWaterIntake = round(points.reduce((sum, p) => sum + p.waterIntake, 0) / numDays);
    const avgSleepHours = round(points.reduce((sum, p) => sum + p.sleepHours, 0) / numDays);

    const trendInfo = this.dailyMetrics.getWeightTrend(uid, dates[0], dates[dates.length - 1]);

    return {
      range: rangeType,
      startDate: dates[0],
      endDate: dates[dates.length - 1],
      points,
      summary: {
        totalCaloriesConsumed,
        totalCaloriesBurned,
        avgCaloriesConsumed,
        avgCaloriesBurned,
        avgNetCalories,
        avgWaterIntake,
        avgSleepHours,
        startWeight: trendInfo.startWeight,
        endWeight: trendInfo.endWeight,
        weightChange: trendInfo.change,
        weightTrend: trendInfo.trend,
        weightTrendMessage: trendInfo.message,
      },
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
