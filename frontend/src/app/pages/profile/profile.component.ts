import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ApiService } from '../../services/api.service';
import { AuthService } from '../../services/auth.service';
import { NotifyService } from '../../services/notify.service';
import { User } from '../../models/models';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  loading = signal(true);
  saving = signal(false);

  profile = signal<User>(
    this.auth.currentUser() ?? {
      id: '',
      email: '',
      name: '',
      age: 0,
      weight: 0,
      height: 0,
      goalCalories: 2000,
    },
  );

  bmi = computed(() => {
    const p = this.profile();
    if (!p.weight || !p.height) return 0;
    const m = p.height / 100;
    return Math.round((p.weight / (m * m)) * 10) / 10;
  });

  bmiCategory = computed(() => {
    const b = this.bmi();
    if (b === 0) return { label: '—', color: '#94a3b8' };
    if (b < 18.5) return { label: 'Underweight', color: '#38bdf8' };
    if (b < 25) return { label: 'Normal', color: '#22c55e' };
    if (b < 30) return { label: 'Overweight', color: '#f97316' };
    return { label: 'Obese', color: '#ef4444' };
  });

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private notify: NotifyService,
  ) {}

  ngOnInit(): void {
    // Load the latest profile for the logged-in user from the backend.
    this.api.getUser().subscribe({
      next: (user) => {
        this.profile.set(user);
        this.loading.set(false);
      },
      error: () => {
        // Fall back to the cached logged-in user if the API is unavailable.
        const cached = this.auth.currentUser();
        if (cached) this.profile.set(cached);
        this.loading.set(false);
      },
    });
  }

  save(): void {
    const p = this.profile();
    this.saving.set(true);
    this.api.updateUser(p.id, p).subscribe({
      next: (user) => {
        this.profile.set(user);
        this.auth.setUser(user); // keep the navbar name in sync
        this.saving.set(false);
        this.notify.success('Profile saved');
      },
      error: () => {
        this.saving.set(false);
        this.notify.error('Failed to save profile');
      },
    });
  }

  update<K extends keyof User>(key: K, value: User[K]): void {
    this.profile.update((p) => ({ ...p, [key]: value }));
  }
}
