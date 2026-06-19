import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../services/api.service';
import { NotifyService } from '../../services/notify.service';
import { Exercise, ExerciseLogEntry, User } from '../../models/models';

@Component({
  selector: 'app-exercise-log',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatListModule,
    MatTooltipModule,
  ],
  templateUrl: './exercise-log.component.html',
  styleUrls: ['./exercise-log.component.scss'],
})
export class ExerciseLogComponent implements OnInit {
  loading = signal(true);
  exercises = signal<Exercise[]>([]);
  entries = signal<ExerciseLogEntry[]>([]);
  user = signal<User | null>(null);
  selectedDate = signal(this.api.today());

  categories = ['All', 'Cardio', 'Strength', 'Flexibility', 'Sports'];
  activeCategory = signal('All');
  search = signal('');

  selected = signal<Exercise | null>(null);
  duration = 30;

  filtered = computed(() => {
    const term = this.search().toLowerCase().trim();
    const cat = this.activeCategory();
    return this.exercises().filter((e) => {
      const matchCat = cat === 'All' || e.category === cat;
      const matchTerm = !term || e.name.toLowerCase().includes(term);
      return matchCat && matchTerm;
    });
  });

  totalBurned = computed(() =>
    this.entries().reduce((sum, e) => sum + e.caloriesBurned, 0),
  );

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
      exercises: this.api.getExercises(),
      entries: this.api.getExerciseLog(date),
      user: this.api.getUser(),
    }).subscribe({
      next: ({ exercises, entries, user }) => {
        this.exercises.set(exercises);
        this.entries.set(entries);
        this.user.set(user);
        this.loading.set(false);
      },
      error: () => {
        this.notify.error('Failed to load exercises. Is the API running?');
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

  select(ex: Exercise): void {
    this.selected.set(ex);
    this.duration = 30;
  }

  /** Live calorie burn preview using stored user weight. */
  previewCalories(): number {
    const ex = this.selected();
    const weight = this.user()?.weight ?? 70;
    if (!ex) return 0;
    return Math.round(ex.metValue * weight * (this.duration / 60));
  }

  add(): void {
    const ex = this.selected();
    if (!ex || this.duration <= 0) return;
    this.api
      .logExercise({
        exerciseId: ex.id,
        durationMinutes: this.duration,
        date: this.selectedDate(),
      })
      .subscribe({
        next: (entry) => {
          this.entries.update((list) => [...list, entry]);
          this.notify.success(`Logged ${ex.name} (${entry.caloriesBurned} kcal)`);
          this.selected.set(null);
        },
        error: () => this.notify.error('Failed to log exercise'),
      });
  }

  remove(entry: ExerciseLogEntry): void {
    this.api.deleteExerciseLog(entry.id).subscribe({
      next: () => {
        this.entries.update((list) => list.filter((e) => e.id !== entry.id));
        this.notify.success('Entry removed');
      },
      error: () => this.notify.error('Failed to remove entry'),
    });
  }
}
