import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';
import { AuthService } from './services/auth.service';

interface NavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
  ],
  template: `
    <!-- Authenticated shell -->
    <ng-container *ngIf="auth.isLoggedIn(); else authView">
      <mat-toolbar class="app-toolbar">
        <button mat-icon-button (click)="sidenav.toggle()" aria-label="Toggle menu">
          <mat-icon>menu</mat-icon>
        </button>
        <mat-icon class="accent-green" style="margin: 0 8px;">fitness_center</mat-icon>
        <span style="font-weight:700;">Fitness Tracker</span>
        <span class="spacer"></span>
        <button mat-button [matMenuTriggerFor]="userMenu">
          <mat-icon>account_circle</mat-icon>
          <span class="user-name">{{ auth.currentUser()?.name }}</span>
          <mat-icon>arrow_drop_down</mat-icon>
        </button>
        <mat-menu #userMenu="matMenu">
          <button mat-menu-item routerLink="/profile">
            <mat-icon>person</mat-icon> <span>Profile</span>
          </button>
          <button mat-menu-item (click)="logout()">
            <mat-icon>logout</mat-icon> <span>Log out</span>
          </button>
        </mat-menu>
      </mat-toolbar>

      <mat-sidenav-container style="height: calc(100vh - 64px);">
        <mat-sidenav
          #sidenav
          class="app-sidenav"
          [mode]="isHandset() ? 'over' : 'side'"
          [opened]="!isHandset()"
        >
          <mat-nav-list>
            <a
              mat-list-item
              *ngFor="let item of navItems"
              [routerLink]="item.path"
              routerLinkActive="active-link"
              (click)="isHandset() && sidenav.close()"
            >
              <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
              <span matListItemTitle>{{ item.label }}</span>
            </a>
          </mat-nav-list>
        </mat-sidenav>

        <mat-sidenav-content>
          <router-outlet></router-outlet>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </ng-container>

    <!-- Unauthenticated: login / signup render full-screen -->
    <ng-template #authView>
      <router-outlet></router-outlet>
    </ng-template>
  `,
  styles: [
    `
      .active-link {
        background: rgba(34, 197, 94, 0.14) !important;
        border-left: 3px solid var(--green);
      }
      .active-link mat-icon,
      .active-link span {
        color: var(--green);
      }
      mat-sidenav-content {
        background: var(--navy);
      }
      .user-name {
        margin: 0 4px;
        font-weight: 600;
      }
    `,
  ],
})
export class AppComponent {
  isHandset = signal(false);

  navItems: NavItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: 'dashboard' },
    { path: '/food-log', label: 'Food Log', icon: 'restaurant' },
    { path: '/exercise-log', label: 'Exercise Log', icon: 'directions_run' },
    { path: '/reports', label: 'Activity Reports', icon: 'bar_chart' },
    { path: '/foods', label: 'Food Catalog', icon: 'menu_book' },
    { path: '/exercises', label: 'Exercise Library', icon: 'sports_gymnastics' },
    { path: '/profile', label: 'Profile', icon: 'person' },
  ];

  constructor(
    public auth: AuthService,
    private router: Router,
    private bp: BreakpointObserver,
  ) {
    this.bp
      .observe([Breakpoints.Handset, Breakpoints.Small])
      .pipe(map((r) => r.matches))
      .subscribe((matches) => this.isHandset.set(matches));
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
