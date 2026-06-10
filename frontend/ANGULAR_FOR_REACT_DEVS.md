# Frontend Explained (for React developers)

How the Angular frontend manages and displays data, mapped to React concepts
you already know. **Short answer:** there's no Redux or Zustand — Angular has
built-in reactivity. This app uses **Signals** (state) + **Services** (the
"store") + **RxJS Observables** (for HTTP). Nothing extra is installed for state.

---

## React → Angular cheat sheet

| React | Angular (used here) | Where in this repo |
|---|---|---|
| `useState` | `signal()` | every page component |
| `useMemo` / derived value | `computed()` | `totals`, `filteredFoods` |
| Zustand/Redux global store | an **injectable service** holding signals | `services/auth.service.ts` |
| `useContext` / providers | **Dependency Injection** (constructor params) | every component |
| `fetch`/`axios` → Promise | `HttpClient` → **Observable** | `services/api.service.ts` |
| `Promise.all` | `forkJoin` | dashboard, food-log |
| `useEffect(fetch, [])` | `ngOnInit()` + `.subscribe()` | every page |
| `{value}` in JSX | `{{ value() }}` in template | every template |
| `onClick={fn}` | `(click)="fn()"` | templates |
| `value={x} onChange` | `[(ngModel)]="x"` (two-way) | forms |

---

## The building blocks

### 1. Signals = `useState`, but callable

A signal is a reactive box around a value (`pages/food-log/food-log.component.ts`):

```ts
loading = signal(true);          // const [loading, setLoading] = useState(true)
foods   = signal<Food[]>([]);    // const [foods, setFoods] = useState([])
```

- **Read** by *calling* it: `foods()`  ← the main difference vs React.
- **Write**: `this.foods.set([...])` or `this.foods.update(list => [...list, x])`.

Any template that reads `foods()` re-renders automatically when you `.set()` it.
Angular tracks exactly which signals each piece of DOM reads, so updates are
surgical — there's no virtual DOM diff.

### 2. `computed()` = `useMemo`, auto-tracked

Derived state that recalculates only when its inputs change:

```ts
totals = computed(() =>
  this.entries().reduce((acc, e) => ({
    calories: acc.calories + e.calories,
    protein:  acc.protein  + e.protein,
    /* ... */
  }), { calories: 0, protein: 0, /* ... */ })
);

filteredFoods = computed(() => {
  const term = this.search().toLowerCase();
  return this.foods().filter(f => f.name.toLowerCase().includes(term));
});
```

`totals()` reads `entries()`; add a food via `entries.update(...)` and the totals
bar updates by itself — no dependency array to manage.

### 3. Services + Dependency Injection = your global store

Closest thing to Zustand/Redux. A service marked `@Injectable({ providedIn: 'root' })`
is an app-wide **singleton**. `services/auth.service.ts` IS the auth store:

```ts
@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly currentUser = signal<User | null>(this.restore());   // global state
  readonly isLoggedIn  = computed(() => this.currentUser() !== null);

  login(email, password) { /* http call, then */ this.persist(res.user); }
  logout() { localStorage.removeItem(KEY); this.currentUser.set(null); }
}
```

It reads/writes `localStorage` — exactly like Zustand's `persist` middleware.
Any component "subscribes" just by injecting it and reading the signal
(`app.component.ts`):

```ts
constructor(public auth: AuthService) {}   // DI hands you the shared instance
```
```html
<span>{{ auth.currentUser()?.name }}</span>   <!-- re-renders on login/logout -->
```

**Dependency Injection**: declare what you need as a constructor parameter and
Angular gives you the singleton. No `<Provider>` wrapper, no `useStore()` hook.

### 4. HttpClient + Observables = async/server data

Angular HTTP returns **Observables** (RxJS), not Promises. An Observable is like
a Promise that can emit over time and is *lazy* — nothing runs until `.subscribe()`
(`services/api.service.ts`):

```ts
getFoods(): Observable<Food[]> {
  return this.http.get<Food[]>(`${BASE}/foods`);   // nothing fires yet
}
```

Consume it (`.subscribe` ≈ `.then`):

```ts
this.api.getFoods().subscribe({
  next:  foods => this.foods.set(foods),
  error: ()    => this.notify.error('...'),
});
```

`forkJoin` = `Promise.all` — fire several requests, wait for all
(`pages/dashboard/dashboard.component.ts`):

```ts
forkJoin({
  summary:   this.api.getDashboard(this.today),
  foods:     this.api.getFoodLog(this.today),
  exercises: this.api.getExerciseLog(this.today),
}).subscribe(({ summary, foods, exercises }) => {
  this.summary.set(summary);
  this.foods.set(foods);
  this.exercises.set(exercises);
});
```

> Note: there's no React Query here — subscription callbacks write results
> straight into signals.

### 5. Templates = how data reaches the screen

HTML with directives instead of JSX:

```html
<div *ngIf="loading()">...</div>                <!-- {loading && ...} -->

<mat-list-item *ngFor="let e of entries()">      <!-- entries.map(e => ...) -->
  <span>{{ e.foodName }}</span>                  <!-- {e.foodName} -->
  <button (click)="remove(e)">Delete</button>    <!-- onClick -->
</mat-list-item>

<input [(ngModel)]="quantity" type="number" />   <!-- value + onChange in one -->
```

`*ngIf` = conditional render · `*ngFor` = `.map` · `{{ }}` = interpolation ·
`(event)` = handler · `[prop]` = bind value in · `[(ngModel)]` = two-way binding.

---

## End-to-end flow: the Food Log page

1. Page loads → `ngOnInit()` (≈ `useEffect([])`) calls `load()`.
2. `load()` uses `forkJoin` to fetch the catalog + today's entries → `.set()`s
   the `foods` and `entries` signals.
3. Template reads `entries()` via `*ngFor` for the list, and `totals()` (computed)
   for the totals bar.
4. Typing in search → `search.set(...)` → `filteredFoods()` recomputes → chips update.
5. Pick a food, set quantity, click "Log Food" → `api.logFood(...).subscribe(...)`
   → on success `entries.update(list => [...list, entry])`.
6. That one `.update()` re-renders the list AND recomputes `totals()` — automatically,
   because both read those signals.

---

## Summary

- **State library:** none. **Signals** replace `useState` / `useMemo` / Zustand
  for local and derived state.
- **Global store:** the `@Injectable` **services** (`AuthService`, `ApiService`)
  are DI singletons — the Redux/Zustand equivalent, including localStorage
  persistence in `AuthService`.
- **Async/server state:** **RxJS Observables** from `HttpClient`; subscriptions
  write results into signals.
- **Feels different from React because:** reactivity is fine-grained and built-in —
  no library to pick, no dependency arrays, and you read state by *calling* the
  signal (`foods()`).
