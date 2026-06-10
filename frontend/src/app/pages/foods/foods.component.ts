import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ApiService } from '../../services/api.service';
import { NotifyService } from '../../services/notify.service';
import { Food } from '../../models/models';
import { AddFoodDialogComponent } from './add-food-dialog.component';

@Component({
  selector: 'app-foods',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatTableModule,
    MatProgressSpinnerModule,
    MatDialogModule,
  ],
  templateUrl: './foods.component.html',
  styleUrls: ['./foods.component.scss'],
})
export class FoodsComponent implements OnInit {
  loading = signal(true);
  foods = signal<Food[]>([]);
  search = signal('');
  columns = ['name', 'calories', 'protein', 'carbs', 'fat', 'serving'];

  filtered = computed(() => {
    const term = this.search().toLowerCase().trim();
    if (!term) return this.foods();
    return this.foods().filter((f) => f.name.toLowerCase().includes(term));
  });

  constructor(
    private api: ApiService,
    private notify: NotifyService,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.api.getFoods().subscribe({
      next: (foods) => {
        this.foods.set(foods);
        this.loading.set(false);
      },
      error: () => {
        this.notify.error('Failed to load foods. Is the API running?');
        this.loading.set(false);
      },
    });
  }

  openAddDialog(): void {
    const ref = this.dialog.open(AddFoodDialogComponent, { width: '460px' });
    ref.afterClosed().subscribe((result: Partial<Food> | undefined) => {
      if (!result) return;
      this.api.createFood(result).subscribe({
        next: (food) => {
          this.foods.update((list) => [...list, food]);
          this.notify.success(`Added ${food.name}`);
        },
        error: () => this.notify.error('Failed to add food'),
      });
    });
  }
}
