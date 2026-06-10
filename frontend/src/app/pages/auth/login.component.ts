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
  selector: 'app-login',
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
      <mat-card class="auth-card">
        <div class="brand">
          <mat-icon class="accent-green">fitness_center</mat-icon>
          <span>Fitness Tracker</span>
        </div>
        <h2>Welcome back</h2>
        <p class="muted">Log in to track your day.</p>

        <form (ngSubmit)="submit()">
          <mat-form-field appearance="outline" class="full">
            <mat-label>Email</mat-label>
            <input matInput type="email" name="email" [(ngModel)]="email" required />
            <mat-icon matPrefix>mail</mat-icon>
          </mat-form-field>

          <mat-form-field appearance="outline" class="full">
            <mat-label>Password</mat-label>
            <input matInput type="password" name="password" [(ngModel)]="password" required />
            <mat-icon matPrefix>lock</mat-icon>
          </mat-form-field>

          <button
            mat-flat-button
            color="primary"
            class="full"
            type="submit"
            [disabled]="loading() || !email || !password"
          >
            <mat-progress-spinner *ngIf="loading()" diameter="20" mode="indeterminate"></mat-progress-spinner>
            <span *ngIf="!loading()">Log In</span>
          </button>
        </form>

        <p class="switch muted">
          No account? <a routerLink="/signup">Sign up</a>
        </p>
        <p class="demo muted">Demo: demo&#64;fitness.app / demo1234</p>
      </mat-card>
    </div>
  `,
  styleUrls: ['./auth.shared.scss'],
})
export class LoginComponent {
  email = '';
  password = '';
  loading = signal(false);

  constructor(
    private auth: AuthService,
    private router: Router,
    private notify: NotifyService,
  ) {}

  submit(): void {
    if (!this.email || !this.password) return;
    this.loading.set(true);
    this.auth.login(this.email.trim(), this.password).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.notify.success(`Welcome, ${res.user.name}!`);
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        this.loading.set(false);
        this.notify.error(err?.error?.message || 'Login failed');
      },
    });
  }
}
