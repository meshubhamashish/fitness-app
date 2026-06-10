import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { Food } from '../../models/models';

@Component({
  selector: 'app-add-food-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogModule,
  ],
  template: `
    <h2 mat-dialog-title>Add Custom Food</h2>
    <mat-dialog-content>
      <mat-form-field appearance="outline" class="full">
        <mat-label>Name</mat-label>
        <input matInput [(ngModel)]="food.name" placeholder="e.g. Homemade Smoothie" />
      </mat-form-field>
      <div class="row">
        <mat-form-field appearance="outline">
          <mat-label>Calories</mat-label>
          <input matInput type="number" [(ngModel)]="food.calories" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Serving</mat-label>
          <input matInput [(ngModel)]="food.serving" placeholder="100g" />
        </mat-form-field>
      </div>
      <div class="row">
        <mat-form-field appearance="outline">
          <mat-label>Protein (g)</mat-label>
          <input matInput type="number" [(ngModel)]="food.protein" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Carbs (g)</mat-label>
          <input matInput type="number" [(ngModel)]="food.carbs" />
        </mat-form-field>
      </div>
      <div class="row">
        <mat-form-field appearance="outline">
          <mat-label>Fat (g)</mat-label>
          <input matInput type="number" [(ngModel)]="food.fat" />
        </mat-form-field>
        <mat-form-field appearance="outline">
          <mat-label>Fiber (g)</mat-label>
          <input matInput type="number" [(ngModel)]="food.fiber" />
        </mat-form-field>
      </div>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-flat-button color="primary" [disabled]="!valid()" (click)="save()">Add Food</button>
    </mat-dialog-actions>
  `,
  styles: [
    `
      .full {
        width: 100%;
      }
      .row {
        display: flex;
        gap: 12px;
      }
      .row mat-form-field {
        flex: 1;
      }
    `,
  ],
})
export class AddFoodDialogComponent {
  food: Partial<Food> = {
    name: '',
    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0,
    fiber: 0,
    sugar: 0,
    serving: '1 serving',
  };

  constructor(private ref: MatDialogRef<AddFoodDialogComponent>) {}

  valid(): boolean {
    return !!this.food.name && (this.food.calories ?? 0) >= 0;
  }

  save(): void {
    this.ref.close(this.food);
  }
}
