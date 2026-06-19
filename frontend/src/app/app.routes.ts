import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
  {
    path: 'login',
    title: 'Log In | Fitness Tracker',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./pages/auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'signup',
    title: 'Sign Up | Fitness Tracker',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./pages/auth/signup.component').then((m) => m.SignupComponent),
  },
  {
    path: 'dashboard',
    title: 'Dashboard | Fitness Tracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(
        (m) => m.DashboardComponent,
      ),
  },
  {
    path: 'food-log',
    title: 'Food Log | Fitness Tracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/food-log/food-log.component').then(
        (m) => m.FoodLogComponent,
      ),
  },
  {
    path: 'exercise-log',
    title: 'Exercise Log | Fitness Tracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/exercise-log/exercise-log.component').then(
        (m) => m.ExerciseLogComponent,
      ),
  },
  {
    path: 'foods',
    title: 'Food Catalog | Fitness Tracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/foods/foods.component').then((m) => m.FoodsComponent),
  },
  {
    path: 'exercises',
    title: 'Exercise Library | Fitness Tracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/exercises/exercises.component').then(
        (m) => m.ExercisesComponent,
      ),
  },
  {
    path: 'profile',
    title: 'Profile | Fitness Tracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/profile/profile.component').then(
        (m) => m.ProfileComponent,
      ),
  },
  {
    path: 'reports',
    title: 'Activity Reports | Fitness Tracker',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/reports/reports.component').then(
        (m) => m.ReportsComponent,
      ),
  },
  { path: '**', redirectTo: 'dashboard' },
];
