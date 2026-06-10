# CLAUDE.md — Frontend (Angular)

Context for Claude Code when working in `frontend/`. See the repo-root `CLAUDE.md`
for the full-stack picture, and `ANGULAR_FOR_REACT_DEVS.md` for a React-dev
explanation of the data flow.

## What this is

Angular 17 SPA for the Fitness Tracker. Port **4200**. Talks to the NestJS API at
`http://localhost:3000` (base URL hardcoded in `services/api.service.ts` and
`services/auth.service.ts`).

## ⚠️ Critical: run with native arm64 Node (Apple Silicon)

This machine is **arm64**, but the default `node` is the **x64** build under
Rosetta. Running `ng serve`/`ng build` with x64 Node causes `zsh: bus error`
(esbuild's x64 binary crashes under emulation).

- Prepend `export PATH="/opt/homebrew/bin:$PATH"` in the shell for ALL frontend
  work — both `npm install` and `npm start`/`npx ng build`.
- `/opt/homebrew/bin/node` is the only arm64 Node; every nvm version is x64.
- Never `npm install` here with x64 Node — it re-pulls the broken x64 esbuild.
  If it happened, `rm -rf node_modules package-lock.json` and reinstall with arm64.

## Commands (run from `frontend/`, arm64 Node)

- `npm install` — install deps
- `npm start` — `ng serve` (http://localhost:4200)
- `npx ng build` — production build; **use to verify compilation after edits**

No tests configured. Verify with `npx ng build`.

## Structure (`src/app/`)

- `services/` — `api.service.ts` (all HTTP), `auth.service.ts` (the global auth
  store: a signal-backed singleton with localStorage persistence),
  `notify.service.ts` (snackbars).
- `guards/auth.guard.ts` — `authGuard` (protects app routes) + `guestGuard`
  (keeps logged-in users off `/login` `/signup`).
- `models/models.ts` — shared interfaces (mirror the API shapes).
- `pages/` — `dashboard`, `food-log`, `exercise-log`, `foods`, `exercises`,
  `profile`, and `auth/` (login + signup).
- `app.component.ts` — the shell (toolbar + sidenav); renders full-screen
  router-outlet when logged out.
- `app.routes.ts` — lazy `loadComponent` routes with guards.
- `app.config.ts` — providers: router, HttpClient, animations.

## Conventions / patterns

- **Standalone components** (no NgModules). Each component lists its own `imports`.
- **State = Signals.** `signal()` for state, `computed()` for derived values
  (e.g. `totals`, `filteredFoods`). Read a signal by calling it: `foods()`.
- **Server data:** `HttpClient` returns RxJS Observables; `.subscribe()` writes
  results into signals. `forkJoin` for parallel loads. No React-Query equivalent.
- **Global store:** `@Injectable({ providedIn: 'root' })` services are singletons,
  obtained via constructor **dependency injection**. `AuthService.currentUser`
  is the shared auth state; `ApiService` reads `auth.currentUserId()` so every
  request is automatically scoped to the logged-in user.
- **Templates:** `*ngIf`, `*ngFor`, `{{ signal() }}`, `(click)`, `[prop]`,
  `[(ngModel)]`. Bigger pages use separate `.html`/`.scss`; small ones (auth,
  dialogs) use inline templates.
- **Charts:** ng2-charts is the installed v5.0.4 which exposes `NgChartsModule`
  (NOT the newer `provideCharts` standalone API). Import `NgChartsModule`; it
  auto-registers Chart.js on import. Used only in the dashboard.
- **Theme:** dark navy `#0f172a`, green `#22c55e`, orange `#f97316`. Material dark
  theme + util classes in `src/styles.scss` (`.page`, `.muted`, `.accent-green`,
  `.badge-*`, etc.). Use `NotifyService` for toasts and show spinners during loads.

## Adding a page

Create a standalone component under `pages/`, add a lazy route in `app.routes.ts`
(with `canActivate: [authGuard]` if it needs login), and a nav item in
`app.component.ts`.
