# CLAUDE.md — Data (JSON storage)

Context for Claude Code when working in `data/`. This folder is the "database" —
plain JSON files the backend reads/writes via `JsonStorageService`.

## Files

| File | Shape | Written by |
|---|---|---|
| `users.json` | `User[]` (incl. `email`, `passwordHash`, `salt`) | auth signup, profile update, seed |
| `foods.json` | `Food[]` (105 items) | seed-merge, `POST /foods` |
| `exercises.json` | `Exercise[]` (52 items) | seed-merge, `POST /exercises` |
| `food-log.json` | `FoodLogEntry[]` | `POST /food-log` |
| `exercise-log.json` | `ExerciseLogEntry[]` | `POST /exercise-log` |

Each file is a single JSON **array** of records; every record has an `id`.

## Schemas

- **User:** `{ id, email, passwordHash, salt, name, age, weight, height, goalCalories }`
  — `passwordHash`/`salt` are scrypt (Node crypto) and must NEVER be exposed by the
  API (`toPublicUser` strips them).
- **Food:** `{ id, name, calories, protein, carbs, fat, fiber, sugar, serving }`
- **Exercise:** `{ id, name, category, metValue, caloriesPer30Min, description, musclesWorked[], difficulty, benefits[] }`
- **FoodLogEntry:** `{ id, userId, date, foodId, foodName, serving, quantity, calories, protein, carbs, fat, fiber, sugar, createdAt }`
- **ExerciseLogEntry:** `{ id, userId, date, exerciseId, exerciseName, category, durationMinutes, weight, metValue, caloriesBurned, createdAt }`

`date` is `YYYY-MM-DD`. Log entries store **computed** nutrition/calories at write
time (a snapshot), so editing a catalog item does not retroactively change history.

## Important behaviors

- **Path:** the backend resolves this folder as
  `path.resolve(process.cwd(), '..', 'data')`, i.e. run the backend from `backend/`.
- **Seeding/merge:** on boot `SeedService` **appends** any catalog item (by `id`)
  present in `backend/src/seed/*.seed.ts` but missing here — it never wipes or
  overwrites existing records. It also ensures the demo `user-1` exists with login
  credentials.
- **IDs:** seeded items use stable readable ids (`food-001`, `ex-001`); records
  created at runtime use UUIDs.
- **Don't hand-edit while the server is running** — the API holds no lock and a
  write will clobber your manual edit (and vice-versa). Stop `start:dev` first.
- **Source of truth for catalogs is the seed files**, not these JSON files. To add
  catalog items permanently, edit `backend/src/seed/foods.seed.ts` /
  `exercises.seed.ts`; the merge brings them in here.

## Reset

Delete `foods.json` / `exercises.json` (re-seeded fresh on next backend start), and
empty the logs with `[]`. Deleting `users.json` drops all accounts (the demo user
is re-created on boot).
