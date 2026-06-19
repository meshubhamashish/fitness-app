export interface Food {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  serving: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: string;
  metValue: number;
  caloriesPer30Min: number;
  description: string;
  musclesWorked: string[];
  difficulty: string;
  benefits: string[];
}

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

export interface User {
  id: string;
  email: string;
  name: string;
  age: number;
  weight: number;
  height: number;
  goalCalories: number;
}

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
  waterIntake?: number;
  sleepHours?: number;
  weight?: number;
  weightTrend?: 'gaining' | 'losing' | 'stable' | 'insufficient_data';
  weightTrendMessage?: string;
}

export interface DailyMetrics {
  id: string;
  userId: string;
  date: string;
  waterIntake: number;
  sleepHours: number;
  weight?: number;
}

export interface ReportDataPoint {
  label: string;
  caloriesConsumed: number;
  caloriesBurned: number;
  netCalories: number;
  waterIntake: number;
  sleepHours: number;
  weight: number;
}

export interface ActivityReport {
  range: 'week' | 'month' | 'year';
  startDate: string;
  endDate: string;
  points: ReportDataPoint[];
  summary: {
    totalCaloriesConsumed: number;
    totalCaloriesBurned: number;
    avgCaloriesConsumed: number;
    avgCaloriesBurned: number;
    avgNetCalories: number;
    avgWaterIntake: number;
    avgSleepHours: number;
    startWeight: number;
    endWeight: number;
    weightChange: number;
    weightTrend: 'gaining' | 'losing' | 'stable' | 'insufficient_data';
    weightTrendMessage: string;
  };
}
