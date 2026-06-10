# Fitness Tracker — Frontend (Angular)

Angular 17 single-page app for the Fitness Tracker.

- **Framework:** Angular 17 (standalone components, signals)
- **UI:** Angular Material (dark theme) + ng2-charts
- **Port:** 4200 · talks to the API at `http://localhost:3000`

## Setup

```bash
cd frontend
npm install
npm start            # → http://localhost:4200
```

The backend must be running on port 3000 (see `../backend`). Log in with the
demo account `demo@fitness.app` / `demo1234`, or create your own via **Sign up**.

| Script | Purpose |
|---|---|
| `npm start` | Dev server (`ng serve`) |
| `npx ng build` | Production build / compile check |

## 🛠️ Troubleshooting

**`zsh: command not found: ng`** — the CLI is local, not global. Use `npm start`
or `npx ng serve` instead of the bare `ng`.

**`zsh: bus error` on Apple Silicon** — your active Node is the x64 build under
Rosetta and esbuild crashes. Run the frontend with native **arm64** Node:

```bash
cd frontend
export PATH="/opt/homebrew/bin:$PATH"   # arm64 node for THIS shell only
rm -rf node_modules package-lock.json   # one-time, to re-pull arm64 esbuild
npm install
npm start
```

Check with `node -p process.arch` (should print `arm64`). Always `npm install`
here with arm64 Node, or it re-pulls the broken x64 esbuild.

## Pages

| Route | Description |
|---|---|
| `/login`, `/signup` | Auth (full-screen, no app shell) |
| `/dashboard` | Calorie ring (consumed vs burned), macros, today's logs, status |
| `/food-log` | Search foods → quantity → auto nutrition; running daily totals |
| `/exercise-log` | Category tabs + search → duration → auto calories burned |
| `/foods` | Food catalog cards + add custom food (dialog) |
| `/exercises` | Exercise library, category filters, difficulty badges |
| `/profile` | Name, age, weight, height, calorie goal + live BMI |

## How the frontend works

There is **no Redux/Zustand** — Angular's built-ins are used:

- **State:** Signals (`signal()` / `computed()`) — Angular's `useState`/`useMemo`.
- **Global store:** injectable singleton services. `AuthService` holds the
  logged-in user (a signal, persisted to `localStorage`); `ApiService` auto-scopes
  every request to that user.
- **Server data:** `HttpClient` Observables (RxJS); subscriptions write into signals.
- **Routing:** lazy-loaded standalone components, guarded by `authGuard`.

A full, React-developer-friendly walkthrough is in
[`ANGULAR_FOR_REACT_DEVS.md`](./ANGULAR_FOR_REACT_DEVS.md).

## Structure

```
src/app/
├── services/   api.service.ts, auth.service.ts, notify.service.ts
├── guards/     auth.guard.ts (authGuard, guestGuard)
├── models/     models.ts (shared interfaces)
├── pages/      dashboard, food-log, exercise-log, foods, exercises, profile, auth/
├── app.component.ts   shell (toolbar + sidenav)
├── app.routes.ts      lazy routes + guards
└── app.config.ts      router / HttpClient / animations providers
```

Theme tokens and shared utility classes live in `src/styles.scss`.
