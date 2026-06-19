import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatListModule } from '@angular/material/list';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { NotifyService } from '../../services/notify.service';
import {
  DashboardSummary,
  ExerciseLogEntry,
  FoodLogEntry,
} from '../../models/models';

interface Macro {
  label: string;
  value: number;
  goal: number;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatProgressBarModule,
    MatListModule,
    NgChartsModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  loading = signal(true);
  summary = signal<DashboardSummary | null>(null);
  foods = signal<FoodLogEntry[]>([]);
  exercises = signal<ExerciseLogEntry[]>([]);
  selectedDate = signal(this.api.today());

  doughnutData: ChartData<'doughnut'> = {
    labels: ['Consumed', 'Burned'],
    datasets: [
      {
        data: [0, 0],
        backgroundColor: ['#22c55e', '#f97316'],
        borderColor: '#0f172a',
        borderWidth: 3,
      },
    ],
  };

  doughnutOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: { labels: { color: '#e2e8f0', font: { size: 13 } } },
    },
  };

  macros = signal<Macro[]>([]);

  constructor(
    private api: ApiService,
    private notify: NotifyService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    const date = this.selectedDate();
    this.loading.set(true);
    forkJoin({
      summary: this.api.getDashboard(date),
      foods: this.api.getFoodLog(date),
      exercises: this.api.getExerciseLog(date),
    }).subscribe({
      next: ({ summary, foods, exercises }) => {
        this.summary.set(summary);
        this.foods.set(foods);
        this.exercises.set(exercises);
        this.doughnutData = {
          ...this.doughnutData,
          datasets: [
            {
              ...this.doughnutData.datasets[0],
              data: [summary.caloriesConsumed, summary.caloriesBurned],
            },
          ],
        };
        this.macros.set([
          { label: 'Protein', value: summary.protein, goal: 150, color: '#22c55e' },
          { label: 'Carbs', value: summary.carbs, goal: 250, color: '#f97316' },
          { label: 'Fat', value: summary.fat, goal: 70, color: '#eab308' },
        ]);
        this.loading.set(false);
      },
      error: () => {
        this.notify.error('Failed to load dashboard data');
        this.loading.set(false);
      },
    });
  }

  changeDate(offset: number): void {
    const d = new Date(this.selectedDate());
    d.setDate(d.getDate() + offset);
    this.selectedDate.set(this.formatDate(d));
    this.load();
  }

  onDateChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.value) {
      this.selectedDate.set(input.value);
      this.load();
    }
  }

  setToday(): void {
    this.selectedDate.set(this.api.today());
    this.load();
  }

  isToday(): boolean {
    return this.selectedDate() === this.api.today();
  }

  private formatDate(d: Date): string {
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
      d.getDate(),
    ).padStart(2, '0')}`;
  }

  macroPct(m: Macro): number {
    return Math.min(100, Math.round((m.value / m.goal) * 100));
  }

  goalPct(): number {
    const s = this.summary();
    if (!s || !s.goalCalories) return 0;
    return Math.min(100, Math.round((s.caloriesConsumed / s.goalCalories) * 100));
  }

  waterPct(water: number): number {
    return Math.min(100, Math.round((water / 2000) * 100));
  }

  sleepPct(sleep: number): number {
    return Math.min(100, Math.round((sleep / 8) * 100));
  }

  addWater(amount: number): void {
    const s = this.summary();
    if (!s) return;
    const current = s.waterIntake || 0;
    const nextVal = Math.max(0, current + amount);
    this.updateMetrics({ waterIntake: nextVal });
  }

  addSleep(amount: number): void {
    const s = this.summary();
    if (!s) return;
    const current = s.sleepHours || 0;
    const nextVal = Math.max(0, current + amount);
    this.updateMetrics({ sleepHours: nextVal });
  }

  updateSleep(val: number): void {
    if (val === undefined || val === null || val < 0) return;
    this.updateMetrics({ sleepHours: val });
  }

  addWeight(amount: number): void {
    const s = this.summary();
    if (!s) return;
    const current = s.weight || 70;
    const nextVal = Math.max(1, Math.round((current + amount) * 10) / 10);
    this.updateMetrics({ weight: nextVal });
  }

  updateWeight(val: number): void {
    if (val === undefined || val === null || val < 1) return;
    this.updateMetrics({ weight: val });
  }

  private updateMetrics(patch: { waterIntake?: number; sleepHours?: number; weight?: number }): void {
    this.api.updateDailyMetrics({
      date: this.selectedDate(),
      ...patch,
    }).subscribe({
      next: (res) => {
        this.summary.update((s) => {
          if (!s) return null;
          return {
            ...s,
            waterIntake: res.waterIntake !== undefined ? res.waterIntake : s.waterIntake,
            sleepHours: res.sleepHours !== undefined ? res.sleepHours : s.sleepHours,
            weight: res.weight !== undefined ? res.weight : s.weight,
          };
        });
        // Also trigger reload to update weight trend if weight was changed
        if (patch.weight !== undefined) {
          this.load();
        }
      },
      error: () => this.notify.error('Failed to update tracking metrics'),
    });
  }

  trendIcon(): string {
    const trend = this.summary()?.weightTrend;
    if (trend === 'losing') return 'trending_down';
    if (trend === 'gaining') return 'trending_up';
    if (trend === 'stable') return 'scale';
    return 'help_outline';
  }

  trendClass(): string {
    const trend = this.summary()?.weightTrend;
    return trend || 'insufficient';
  }

  trendMessage(): string {
    return this.summary()?.weightTrendMessage || 'Log weight on multiple days for trends';
  }
}
