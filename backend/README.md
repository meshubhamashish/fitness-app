# Fitness Tracker — Backend (NestJS API)

REST API for the Fitness Tracker. **No database** — all data is stored as JSON
files in the sibling `../data/` folder through a generic `JsonStorageService`.

- **Framework:** NestJS 10
- **Port:** 3000
- **CORS:** allows `http://localhost:4200` (the Angular dev server)

## Setup

```bash
cd backend
npm install
npm run start:dev     # watch mode → http://localhost:3000
```

> Start the server with `backend/` as the working directory — the data folder is
> resolved relative to it (`../data`). On first launch the catalogs and demo user
> are auto-seeded.

| Script | Purpose |
|---|---|
| `npm run start:dev` | Run in watch mode |
| `npm run build` | Compile to `dist/` (also the typecheck) |
| `npm run start:prod` | Run the compiled build |

## Project structure

```
src/
├── storage/        JsonStorageService (generic CRUD) + global StorageModule
├── seed/           foods.seed.ts, exercises.seed.ts + SeedService (merge-on-boot)
├── auth/           signup/login + password.util.ts (scrypt hashing)
├── users/          profile read/update (strips password fields)
├── foods/          food catalog CRUD
├── exercises/      exercise catalog CRUD (+ ?category= filter)
├── food-log/       per-user food entries (computes nutrition)
├── exercise-log/   per-user exercise entries (computes calories burned)
├── dashboard/      daily aggregated summary
├── common/         date.util.ts (today(), DEFAULT_USER_ID)
└── app.module.ts   wires all modules
```

## API endpoints

**Auth**
- `POST /auth/signup` — body `{ email, password, name, age?, weight?, height?, goalCalories? }` → `{ user }`
- `POST /auth/login` — body `{ email, password }` → `{ user }` (401 on bad creds)

**Users / profile**
- `GET /users/:id`
- `PUT /users/:id` — profile fields only (`name, age, weight, height, goalCalories`)

**Foods**
- `GET /foods` · `GET /foods/:id` · `POST /foods` · `PUT /foods/:id` · `DELETE /foods/:id`

**Exercises**
- `GET /exercises` · `GET /exercises?category=Cardio` · `GET /exercises/:id` · `POST /exercises`

**Food log**
- `GET /food-log?userId=&date=YYYY-MM-DD` · `POST /food-log` (`{ foodId, quantity, date?, userId? }`) · `DELETE /food-log/:id`

**Exercise log**
- `GET /exercise-log?userId=&date=YYYY-MM-DD` · `POST /exercise-log` (`{ exerciseId, durationMinutes, weight?, date?, userId? }`) · `DELETE /exercise-log/:id`

**Dashboard**
- `GET /dashboard/summary?userId=&date=YYYY-MM-DD` →
  `{ caloriesConsumed, caloriesBurned, netCalories, protein, carbs, fat, fiber, goalCalories, exerciseSessions, foodEntries, status }`

## How it works

- **Storage:** `JsonStorageService` reads/writes one JSON array per collection,
  with synchronous `fs.writeFileSync` so concurrent requests can't corrupt a file.
- **Seeding/migration:** `SeedService` runs on boot and **merges** any missing
  catalog items by `id` (your data is never wiped). It also ensures the demo user.
- **Auth:** passwords are hashed with Node `crypto` scrypt (salt + hash). The
  stored `passwordHash`/`salt` are never returned — responses use `toPublicUser`.
  Sessions are client-side (the frontend stores the user); there is no JWT.
- **Per-user data:** every log/dashboard query filters by `userId`.
- **Calorie burn:** `calories = MET × weight(kg) × duration(hours)`.

## Demo account

```
email:    demo@fitness.app
password: demo1234
```

## Adding foods / exercises

Edit `src/seed/foods.seed.ts` or `src/seed/exercises.seed.ts` with a new stable
`id` (e.g. `food-106`). Restart — the new items merge into `../data/*.json`
automatically.
