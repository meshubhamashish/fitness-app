import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { NotifyService } from '../../services/notify.service';
import { Food, FoodLogEntry } from '../../models/models';

@Component({
  selector: 'app-food-log',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatAutocompleteModule,
    MatProgressSpinnerModule,
    MatListModule,
    MatTooltipModule,
  ],
  templateUrl: './food-log.component.html',
  styleUrls: ['./food-log.component.scss'],
})
export class FoodLogComponent implements OnInit {
  loading = signal(true);
  foods = signal<Food[]>([]);
  entries = signal<FoodLogEntry[]>([]);
  selectedDate = signal(this.api.today());

  search = signal('');
  selectedFood = signal<Food | null>(null);
  quantity = 1;

  filteredFoods = computed(() => {
    const term = this.search().toLowerCase().trim();
    const list = this.foods();
    if (!term) return list;
    return list.filter((f) => f.name.toLowerCase().includes(term));
  });

  totals = computed(() => {
    return this.entries().reduce(
      (acc, e) => ({
        calories: acc.calories + e.calories,
        protein: acc.protein + e.protein,
        carbs: acc.carbs + e.carbs,
        fat: acc.fat + e.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 },
    );
  });

  constructor(
    private api: ApiService,
    private notify: NotifyService,
    private route: ActivatedRoute,
  ) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const qDate = params['date'];
      if (qDate) {
        this.selectedDate.set(qDate);
      } else {
        this.selectedDate.set(this.api.today());
      }
      this.load();
    });
  }

  load(): void {
    const date = this.selectedDate();
    this.loading.set(true);
    forkJoin({
      foods: this.api.getFoods(),
      entries: this.api.getFoodLog(date),
    }).subscribe({
      next: ({ foods, entries }) => {
        this.foods.set(foods);
        this.entries.set(entries);
        this.loading.set(false);
      },
      error: () => {
        this.notify.error('Failed to load food data. Is the API running?');
        this.loading.set(false);
      },
    });
  }

  onDateChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.value) {
      this.selectedDate.set(input.value);
      this.load();
    }
  }

  selectFood(food: Food): void {
    this.selectedFood.set(food);
    this.quantity = 1;
  }

  /** Live preview of nutrition for the chosen quantity. */
  preview(field: keyof Food): number {
    const f = this.selectedFood();
    if (!f) return 0;
    return Math.round((f[field] as number) * this.quantity * 10) / 10;
  }

  add(): void {
    const f = this.selectedFood();
    if (!f || this.quantity <= 0) return;
    this.api
      .logFood({ foodId: f.id, quantity: this.quantity, date: this.selectedDate() })
      .subscribe({
        next: (entry) => {
          this.entries.update((list) => [...list, entry]);
          this.notify.success(`Logged ${f.name}`);
          this.selectedFood.set(null);
          this.search.set('');
        },
        error: () => this.notify.error('Failed to log food'),
      });
  }

  remove(entry: FoodLogEntry): void {
    this.api.deleteFoodLog(entry.id).subscribe({
      next: () => {
        this.entries.update((list) => list.filter((e) => e.id !== entry.id));
        this.notify.success('Entry removed');
      },
      error: () => this.notify.error('Failed to remove entry'),
    });
  }
}
