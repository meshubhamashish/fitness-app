import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  DashboardSummary,
  Exercise,
  ExerciseLogEntry,
  Food,
  FoodLogEntry,
  User,
  DailyMetrics,
  ActivityReport,
} from '../models/models';
import { AuthService } from './auth.service';

const BASE = 'http://localhost:3000';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(
    private http: HttpClient,
    private auth: AuthService,
  ) {}

  /** Id of the logged-in user — every per-user request defaults to this. */
  private uid(): string {
    return this.auth.currentUserId();
  }

  /** Today's date as YYYY-MM-DD in local time. */
  today(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate(),
    ).padStart(2, '0')}`;
  }

  // ---- Foods ----
  getFoods(): Observable<Food[]> {
    return this.http.get<Food[]>(`${BASE}/foods`);
  }
  createFood(food: Partial<Food>): Observable<Food> {
    return this.http.post<Food>(`${BASE}/foods`, food);
  }
  deleteFood(id: string): Observable<{ deleted: boolean }> {
    return this.http.delete<{ deleted: boolean }>(`${BASE}/foods/${id}`);
  }

  // ---- Exercises ----
  getExercises(category?: string): Observable<Exercise[]> {
    let params = new HttpParams();
    if (category && category !== 'All') params = params.set('category', category);
    return this.http.get<Exercise[]>(`${BASE}/exercises`, { params });
  }
  createExercise(ex: Partial<Exercise>): Observable<Exercise> {
    return this.http.post<Exercise>(`${BASE}/exercises`, ex);
  }

  // ---- Food log ----
  getFoodLog(date: string, userId = this.uid()): Observable<FoodLogEntry[]> {
    const params = new HttpParams().set('userId', userId).set('date', date);
    return this.http.get<FoodLogEntry[]>(`${BASE}/food-log`, { params });
  }
  logFood(payload: {
    foodId: string;
    quantity: number;
    date: string;
    userId?: string;
  }): Observable<FoodLogEntry> {
    return this.http.post<FoodLogEntry>(`${BASE}/food-log`, {
      userId: this.uid(),
      ...payload,
    });
  }
  deleteFoodLog(id: string): Observable<{ deleted: boolean }> {
    return this.http.delete<{ deleted: boolean }>(`${BASE}/food-log/${id}`);
  }

  // ---- Exercise log ----
  getExerciseLog(
    date: string,
    userId = this.uid(),
  ): Observable<ExerciseLogEntry[]> {
    const params = new HttpParams().set('userId', userId).set('date', date);
    return this.http.get<ExerciseLogEntry[]>(`${BASE}/exercise-log`, { params });
  }
  logExercise(payload: {
    exerciseId: string;
    durationMinutes: number;
    date: string;
    weight?: number;
    userId?: string;
  }): Observable<ExerciseLogEntry> {
    return this.http.post<ExerciseLogEntry>(`${BASE}/exercise-log`, {
      userId: this.uid(),
      ...payload,
    });
  }
  deleteExerciseLog(id: string): Observable<{ deleted: boolean }> {
    return this.http.delete<{ deleted: boolean }>(`${BASE}/exercise-log/${id}`);
  }

  // ---- Users / profile ----
  getUser(id = this.uid()): Observable<User> {
    return this.http.get<User>(`${BASE}/users/${id}`);
  }
  updateUser(id: string, patch: Partial<User>): Observable<User> {
    return this.http.put<User>(`${BASE}/users/${id}`, patch);
  }

  // ---- Dashboard ----
  getDashboard(date: string, userId = this.uid()): Observable<DashboardSummary> {
    const params = new HttpParams().set('userId', userId).set('date', date);
    return this.http.get<DashboardSummary>(`${BASE}/dashboard/summary`, {
      params,
    });
  }

  // ---- Daily Metrics ----
  updateDailyMetrics(payload: {
    date: string;
    waterIntake?: number;
    sleepHours?: number;
    weight?: number;
    userId?: string;
  }): Observable<DailyMetrics> {
    return this.http.post<DailyMetrics>(`${BASE}/daily-metrics`, {
      userId: this.uid(),
      ...payload,
    });
  }

  // ---- Activity Reports ----
  getActivityReport(range: string, date: string, userId = this.uid()): Observable<ActivityReport> {
    const params = new HttpParams()
      .set('userId', userId)
      .set('range', range)
      .set('date', date);
    return this.http.get<ActivityReport>(`${BASE}/dashboard/report`, { params });
  }
}
