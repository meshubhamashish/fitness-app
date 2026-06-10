import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ApiService } from '../../services/api.service';
import { NotifyService } from '../../services/notify.service';
import { Exercise } from '../../models/models';

@Component({
  selector: 'app-exercises',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatButtonToggleModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './exercises.component.html',
  styleUrls: ['./exercises.component.scss'],
})
export class ExercisesComponent implements OnInit {
  loading = signal(true);
  exercises = signal<Exercise[]>([]);
  categories = ['All', 'Cardio', 'Strength', 'Flexibility', 'Sports'];
  activeCategory = signal('All');
  search = signal('');

  filtered = computed(() => {
    const term = this.search().toLowerCase().trim();
    const cat = this.activeCategory();
    return this.exercises().filter((e) => {
      const matchCat = cat === 'All' || e.category === cat;
      const matchTerm = !term || e.name.toLowerCase().includes(term);
      return matchCat && matchTerm;
    });
  });

  constructor(
    private api: ApiService,
    private notify: NotifyService,
  ) {}

  ngOnInit(): void {
    this.api.getExercises().subscribe({
      next: (list) => {
        this.exercises.set(list);
        this.loading.set(false);
      },
      error: () => {
        this.notify.error('Failed to load exercises. Is the API running?');
        this.loading.set(false);
      },
    });
  }

  badgeClass(difficulty: string): string {
    return 'badge badge-' + difficulty.toLowerCase();
  }
}
