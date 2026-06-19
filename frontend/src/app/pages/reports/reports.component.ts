import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NgChartsModule } from 'ng2-charts';
import { ChartConfiguration, ChartData } from 'chart.js';
import { ApiService } from '../../services/api.service';
import { NotifyService } from '../../services/notify.service';
import { ActivityReport } from '../../models/models';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatProgressSpinnerModule,
    NgChartsModule,
  ],
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss'],
})
export class ReportsComponent implements OnInit {
  loading = signal(true);
  range = signal<'week' | 'month' | 'year'>('week');
  report = signal<ActivityReport | null>(null);

  // Calorie Chart
  calorieData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      { data: [], label: 'Consumed', backgroundColor: '#22c55e', hoverBackgroundColor: '#1eb656', borderRadius: 4 },
      { data: [], label: 'Burned', backgroundColor: '#f97316', hoverBackgroundColor: '#ef6a12', borderRadius: 4 },
    ],
  };

  calorieOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#e2e8f0', font: { size: 12 } } },
    },
    scales: {
      x: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, ticks: { color: '#94a3b8' }, title: { display: true, text: 'kcal', color: '#94a3b8' } },
    },
  };

  // Sleep & Water Chart (Left Y: Sleep Hours, Right Y: Water ml)
  metricsData: ChartData<'line'> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Sleep (hours)',
        borderColor: '#a855f7',
        backgroundColor: 'rgba(168, 85, 247, 0.15)',
        fill: true,
        tension: 0.35,
        yAxisID: 'y',
      },
      {
        data: [],
        label: 'Water (ml)',
        borderColor: '#38bdf8',
        backgroundColor: 'rgba(56, 189, 248, 0.15)',
        fill: true,
        tension: 0.35,
        yAxisID: 'y1',
      },
    ],
  };

  metricsOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#e2e8f0', font: { size: 12 } } },
    },
    scales: {
      x: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, ticks: { color: '#94a3b8' } },
      y: {
        type: 'linear',
        position: 'left',
        title: { display: true, text: 'Sleep (hours)', color: '#94a3b8' },
        grid: { color: 'rgba(148, 163, 184, 0.08)' },
        ticks: { color: '#94a3b8' },
      },
      y1: {
        type: 'linear',
        position: 'right',
        title: { display: true, text: 'Water (ml)', color: '#94a3b8' },
        grid: { drawOnChartArea: false },
        ticks: { color: '#94a3b8' },
      },
    },
  };

  // Weight Chart
  weightData: ChartData<'line'> = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Weight (kg)',
        borderColor: '#fb7185',
        backgroundColor: 'rgba(251, 113, 133, 0.15)',
        fill: true,
        tension: 0.35,
        pointBackgroundColor: '#fb7185',
      },
    ],
  };

  weightOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#e2e8f0', font: { size: 12 } } },
    },
    scales: {
      x: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, ticks: { color: '#94a3b8' } },
      y: { grid: { color: 'rgba(148, 163, 184, 0.08)' }, ticks: { color: '#94a3b8' }, title: { display: true, text: 'kg', color: '#94a3b8' } },
    },
  };

  constructor(
    private api: ApiService,
    private notify: NotifyService,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    const todayStr = this.api.today();
    this.api.getActivityReport(this.range(), todayStr).subscribe({
      next: (data) => {
        this.report.set(data);
        this.updateCharts(data);
        this.loading.set(false);
      },
      error: () => {
        this.notify.error('Failed to load activity report');
        this.loading.set(false);
      },
    });
  }

  onRangeChange(r: 'week' | 'month' | 'year'): void {
    this.range.set(r);
    this.load();
  }

  private updateCharts(data: ActivityReport): void {
    const labels = data.points.map((p) => this.formatLabel(p.label, data.range));
    const consumed = data.points.map((p) => p.caloriesConsumed);
    const burned = data.points.map((p) => p.caloriesBurned);
    const sleep = data.points.map((p) => p.sleepHours);
    const water = data.points.map((p) => p.waterIntake);
    const weight = data.points.map((p) => p.weight);

    // Update Calorie Chart
    this.calorieData = {
      labels,
      datasets: [
        { ...this.calorieData.datasets[0], data: consumed },
        { ...this.calorieData.datasets[1], data: burned },
      ],
    };

    // Update Sleep & Water Chart
    this.metricsData = {
      labels,
      datasets: [
        { ...this.metricsData.datasets[0], data: sleep },
        { ...this.metricsData.datasets[1], data: water },
      ],
    };

    // Update Weight Chart
    this.weightData = {
      labels,
      datasets: [{ ...this.weightData.datasets[0], data: weight }],
    };
  }

  private formatLabel(label: string, range: string): string {
    if (range === 'year') {
      const [y, m] = label.split('-');
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${monthNames[parseInt(m, 10) - 1]} ${y}`;
    }
    // YYYY-MM-DD -> MM/DD
    const parts = label.split('-');
    if (parts.length === 3) {
      return `${parts[1]}/${parts[2]}`;
    }
    return label;
  }

  trendIcon(): string {
    const trend = this.report()?.summary.weightTrend;
    if (trend === 'losing') return 'trending_down';
    if (trend === 'gaining') return 'trending_up';
    if (trend === 'stable') return 'scale';
    return 'help_outline';
  }

  trendClass(): string {
    const trend = this.report()?.summary.weightTrend;
    return trend || 'insufficient';
  }

  trendMessage(): string {
    return this.report()?.summary.weightTrendMessage || 'Log weight on multiple days';
  }
}
