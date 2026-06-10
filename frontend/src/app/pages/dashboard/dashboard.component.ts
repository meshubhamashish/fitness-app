import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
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
  today = this.api.today();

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

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    forkJoin({
      summary: this.api.getDashboard(this.today),
      foods: this.api.getFoodLog(this.today),
      exercises: this.api.getExerciseLog(this.today),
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
      error: () => this.loading.set(false),
    });
  }

  macroPct(m: Macro): number {
    return Math.min(100, Math.round((m.value / m.goal) * 100));
  }

  goalPct(): number {
    const s = this.summary();
    if (!s || !s.goalCalories) return 0;
    return Math.min(100, Math.round((s.caloriesConsumed / s.goalCalories) * 100));
  }
}
