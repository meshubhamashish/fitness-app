import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../services/auth.service';
import { NotifyService } from '../../services/notify.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  template: `
    <div class="auth-wrap">
      <mat-card class="auth-card wide">
        <div class="brand">
          <mat-icon class="accent-green">fitness_center</mat-icon>
          <span>Fitness Tracker</span>
        </div>
        <h2>Create your account</h2>
        <p class="muted">Start logging your meals and workouts.</p>

        <form (ngSubmit)="submit()">
          <mat-form-field appearance="outline" class="full">
            <mat-label>Full name</mat-label>
            <input matInput name="name" [(ngModel)]="model.name" required />
            <mat-icon matPrefix>person</mat-icon>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full">
            <mat-label>Email</mat-label>
            <input matInput type="email" name="email" [(ngModel)]="model.email" required />
            <mat-icon matPrefix>mail</mat-icon>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full">
            <mat-label>Password (min 6 chars)</mat-label>
            <input matInput type="password" name="password" [(ngModel)]="model.password" required />
            <mat-icon matPrefix>lock</mat-icon>
          </mat-form-field>

          <div class="row">
            <mat-form-field appearance="outline">
              <mat-label>Age</mat-label>
              <input matInput type="number" name="age" [(ngModel)]="model.age" />
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Weight (kg)</mat-label>
              <input matInput type="number" name="weight" [(ngModel)]="model.weight" />
            </mat-form-field>
          </div>

          <div class="row">
            <mat-form-field appearance="outline">
              <mat-label>Height (cm)</mat-label>
              <input matInput type="number" name="height" [(ngModel)]="model.height" />
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Calorie goal</mat-label>
              <input matInput type="number" name="goal" [(ngModel)]="model.goalCalories" />
            </mat-form-field>
          </div>

          <button
            mat-flat-button
            color="primary"
            class="full"
            type="submit"
            [disabled]="loading() || !valid()"
          >
            <mat-progress-spinner *ngIf="loading()" diameter="20" mode="indeterminate"></mat-progress-spinner>
            <span *ngIf="!loading()">Sign Up</span>
          </button>
        </form>

        <p class="switch muted">Already have an account? <a routerLink="/login">Log in</a></p>
      </mat-card>
    </div>
  `,
  styleUrls: ['./auth.shared.scss'],
})
export class SignupComponent {
  model = {
    name: '',
    email: '',
    password: '',
    age: 25,
    weight: 70,
    height: 170,
    goalCalories: 2000,
  };
  loading = signal(false);

  constructor(
    private auth: AuthService,
    private router: Router,
    private notify: NotifyService,
  ) {}

  valid(): boolean {
    return (
      !!this.model.name &&
      !!this.model.email &&
      (this.model.password?.length ?? 0) >= 6
    );
  }

  submit(): void {
    if (!this.valid()) return;
    this.loading.set(true);
    this.auth
      .signup({
        ...this.model,
        email: this.model.email.trim(),
      })
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          this.notify.success(`Welcome, ${res.user.name}!`);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          this.loading.set(false);
          this.notify.error(err?.error?.message || 'Sign up failed');
        },
      });
  }
}
