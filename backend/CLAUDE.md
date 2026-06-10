# CLAUDE.md — Backend (NestJS API)

Context for Claude Code when working in `backend/`. See the repo-root `CLAUDE.md`
for the full-stack picture.

## What this is

NestJS REST API for the Fitness Tracker. Port **3000**. No database — persistence
is plain JSON files in the sibling `../data/` folder via a generic
`JsonStorageService`.

## Commands (run from `backend/`)

- `npm install` — install deps
- `npm run start:dev` — watch mode (http://localhost:3000)
- `npm run build` — compile; **use this to typecheck after any edit**
- `npm run start:prod` — run the compiled `dist/main.js`

No tests are configured. Verify with `npm run build` + curling endpoints.
The backend runs fine on the default (x64) Node — the arm64 gotcha only affects
the frontend.

## ⚠️ Run from the `backend/` folder

`JsonStorageService` resolves the data dir as
`path.resolve(process.cwd(), '..', 'data')`. Start the API with `backend/` as the
cwd or it won't find (and will recreate) the data files in the wrong place.

## Module map (`src/`)

- `storage/` — `JsonStorageService` (generic CRUD, synchronous `fs.writeFileSync`)
  + `@Global()` `StorageModule`. Each collection = one `<name>.json` array of `{id,...}`.
- `seed/` — `foods.seed.ts`, `exercises.seed.ts` (the catalogs) + `SeedService`
  (`OnModuleInit`). Seeding **merges by `id`**: missing seed items get appended,
  existing/user data is never overwritten. Also ensures the demo user exists.
- `auth/` — `AuthController` (`POST /auth/signup`, `POST /auth/login`),
  `AuthService`, `password.util.ts` (Node `crypto` scrypt: salt + hash). No JWT.
- `users/` — profile `GET /users/:id`, `PUT /users/:id`. `toPublicUser` strips
  `passwordHash`/`salt` before returning. PUT only touches profile fields.
- `foods/`, `exercises/` — catalog CRUD. `exercises` supports `?category=`.
- `food-log/`, `exercise-log/` — per-user date-stamped logs; the service looks up
  the catalog item and computes nutrition / calories at write time.
- `dashboard/` — aggregates a day's logs into a summary + motivational `status`.
- `common/date.util.ts` — `today()` (YYYY-MM-DD) + `DEFAULT_USER_ID`.

## Conventions

- One module per resource: `dto/` + `*.service.ts` + `*.controller.ts` + `*.module.ts`.
- Inject `JsonStorageService`; register new modules in `app.module.ts`.
- DTOs use `class-validator`; a global `ValidationPipe` (`whitelist`, `transform`)
  is set in `main.ts`. CORS allows `http://localhost:4200`.
- Throw `NotFoundException` / `UnauthorizedException` / `ConflictException` — Nest
  maps them to 404/401/409.
- IDs: seed data uses stable readable ids (`food-001`, `ex-001`); runtime-created
  records use `uuid`.

## Calorie burn

MET formula in `exercise-log.service.ts`:
`calories = metValue × weight(kg) × (durationMinutes / 60)`.
Weight = request weight, else the user's profile weight, else 70kg.

## Adding catalog items

Edit `seed/foods.seed.ts` or `seed/exercises.seed.ts` with a new stable `id`. On
the next `start:dev` the SeedService merges it into `../data/*.json`. To apply
without a restart, also merge the item by `id` into the live `../data/*.json`.
