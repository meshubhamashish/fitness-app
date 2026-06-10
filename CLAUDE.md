# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Project overview

Full-stack **Fitness Tracker**: log meals and workouts, see calories-in vs
calories-burned, macros, and a daily dashboard. Multi-user with signup/login.

- **Frontend:** Angular 17, standalone components, Angular Material, ng2-charts. Port **4200**.
- **Backend:** NestJS REST API. Port **3000**.
- **Storage:** plain JSON files in `/data` (no database), via a generic `JsonStorageService`.

## Repo layout

```
fitness-app/
├── backend/    # NestJS API
│   └── src/
│       ├── storage/        # JsonStorageService (generic CRUD) + global StorageModule
│       ├── seed/           # seed data (foods.seed.ts, exercises.seed.ts) + SeedService
│       ├── auth/           # signup/login, password.util.ts (scrypt hashing)
│       ├── users/          # profile read/update (sanitizes secrets)
│       ├── foods/ exercises/ food-log/ exercise-log/ dashboard/
│       ├── common/date.util.ts   # today() + DEFAULT_USER_ID
│       ├── app.module.ts main.ts
├── frontend/   # Angular app
│   └── src/app/
│       ├── services/   # api.service.ts, auth.service.ts, notify.service.ts
│       ├── guards/     # auth.guard.ts (authGuard, guestGuard)
│       ├── models/models.ts
│       ├── pages/      # dashboard, food-log, exercise-log, foods, exercises, profile, auth/
│       ├── app.component.ts (shell), app.routes.ts, app.config.ts
└── data/       # users.json, foods.json, exercises.json, food-log.json, exercise-log.json
```

## Commands

**Backend** (from `backend/`):
- `npm install` — install deps
- `npm run start:dev` — run API in watch mode (http://localhost:3000)
- `npm run build` — compile (use this to typecheck after backend edits)

**Frontend** (from `frontend/`):
- `npm install` — install deps
- `npm start` — `ng serve` (http://localhost:4200)
- `npx ng build` — production build (use to verify compilation after frontend edits)

There are no unit tests configured. Verify changes by building both projects and,
where useful, curling the API.

## ⚠️ Critical environment gotcha (this machine is Apple Silicon)

The user's default `node` is the **x64** build under Rosetta, but the machine is
**arm64**. Running the Angular dev server with x64 Node causes `zsh: bus error`
(esbuild's x64 native binary crashes under emulation).

- Run everything in `frontend/` (both `npm install` AND `npm start`/`ng build`)
  with native arm64 Node: prepend `export PATH="/opt/homebrew/bin:$PATH"` in that shell.
- `/opt/homebrew/bin/node` is the only arm64 Node; all nvm versions are x64.
- Never `npm install` the frontend with x64 Node — it re-pulls the broken x64 esbuild.
- The **backend** has no native esbuild dep and runs fine on the default x64 Node.

## Architecture notes

- **JsonStorageService** (`backend/src/storage/`): generic, `@Global()`-injected.
  `getAll/getById/create/update/delete`, synchronous `fs.writeFileSync` (avoids
  mid-write corruption). Each collection = one `<name>.json` array of `{id, ...}`.
- **Data dir** resolves to `path.resolve(process.cwd(), '..', 'data')` — i.e. run
  the backend from the `backend/` folder so it finds the sibling `data/`.
- **SeedService** (`OnModuleInit`): **merges** missing seed items into existing
  catalog files by `id` (never wipes user data), and ensures the demo user exists.
- **Auth:** `password.util.ts` uses Node `crypto` scrypt (salt + hash). `UsersService`
  / `AuthService` strip `passwordHash`/`salt` via `toPublicUser` before returning.
  Sessions are client-side only (localStorage in `AuthService`) — no JWT.
- **Per-user data:** every log/dashboard query filters by `userId`. The frontend
  `ApiService` auto-sends the logged-in user's id from `AuthService.currentUserId()`.
- **Calorie burn:** MET formula `calories = MET × weight(kg) × duration(hours)`,
  weight from the request or the user's profile (default 70kg). In
  `exercise-log.service.ts`.
- **Default/demo user:** id `user-1`, login `demo@fitness.app` / `demo1234`.

## Conventions

- Angular: **standalone components**, **signals** for state, lazy `loadComponent`
  routes. Bigger pages use separate `.html`/`.scss`; small ones (auth, dialogs)
  use inline templates.
- Theme: dark navy `#0f172a`, green `#22c55e`, orange `#f97316`. Global styles +
  Material dark theme in `frontend/src/styles.scss`. Use the existing util classes
  (`.page`, `.page-title`, `.muted`, `.accent-green`, `.badge-*`, etc.).
- All API base URL is `http://localhost:3000` (hardcoded in `api.service.ts` /
  `auth.service.ts`). CORS allows `localhost:4200`.
- Use `NotifyService` for snackbars; show spinners during loads.

## Common tasks

- **Add catalog foods/exercises:** edit `backend/src/seed/foods.seed.ts` or
  `exercises.seed.ts` with a new stable `id` (e.g. `food-106`). On the next
  backend (re)start the SeedService merges them into `data/*.json`. To apply
  immediately without restart, also merge by `id` into the live `data/*.json`.
- **New API resource:** follow the module pattern (dto/ + service + controller +
  module), inject `JsonStorageService`, register in `app.module.ts`.
- **New page:** add a standalone component under `pages/`, a lazy route in
  `app.routes.ts` (with `authGuard` if it needs login), and a nav item in
  `app.component.ts`.

## Data model (key fields)

- **Food:** `id, name, calories, protein, carbs, fat, fiber, sugar, serving`
- **Exercise:** `id, name, category, metValue, caloriesPer30Min, description, musclesWorked[], difficulty, benefits[]`
- **User:** `id, email, name, age, weight, height, goalCalories` (+ `passwordHash, salt` stored, never returned)
- **FoodLogEntry / ExerciseLogEntry:** date-stamped (`YYYY-MM-DD`), carry `userId` and computed nutrition / `caloriesBurned`.
