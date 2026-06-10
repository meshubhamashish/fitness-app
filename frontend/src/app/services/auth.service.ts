import { Injectable, computed, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { User } from '../models/models';

const BASE = 'http://localhost:3000';
const LS_KEY = 'fitness-current-user';

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  age?: number;
  weight?: number;
  height?: number;
  goalCalories?: number;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  /** The currently logged-in user, restored from localStorage on load. */
  readonly currentUser = signal<User | null>(this.restore());
  readonly isLoggedIn = computed(() => this.currentUser() !== null);

  constructor(private http: HttpClient) {}

  private restore(): User | null {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as User;
    } catch {
      return null;
    }
  }

  /** Current user id, used by ApiService for all per-user requests. */
  currentUserId(): string {
    return this.currentUser()?.id ?? '';
  }

  private persist(user: User): void {
    localStorage.setItem(LS_KEY, JSON.stringify(user));
    this.currentUser.set(user);
  }

  /** Keep the cached user in sync after a profile update. */
  setUser(user: User): void {
    this.persist(user);
  }

  login(email: string, password: string): Observable<{ user: User }> {
    return this.http
      .post<{ user: User }>(`${BASE}/auth/login`, { email, password })
      .pipe(tap((res) => this.persist(res.user)));
  }

  signup(payload: SignupPayload): Observable<{ user: User }> {
    return this.http
      .post<{ user: User }>(`${BASE}/auth/signup`, payload)
      .pipe(tap((res) => this.persist(res.user)));
  }

  logout(): void {
    localStorage.removeItem(LS_KEY);
    this.currentUser.set(null);
  }
}
