# Fitness Tracker — Data (JSON storage)

This folder is the app's storage layer. Instead of a database, the backend keeps
everything in plain JSON files here, read and written by its `JsonStorageService`.

> The backend resolves this folder relative to its own working directory
> (`../data`), so run the API from the `backend/` folder.

## Files

| File | Contents |
|---|---|
| `users.json` | Accounts + profiles (includes hashed passwords) |
| `foods.json` | Food catalog — 105 items |
| `exercises.json` | Exercise catalog — 52 items |
| `food-log.json` | Logged food entries (all users) |
| `exercise-log.json` | Logged exercise entries (all users) |

Each file is a JSON **array** of objects, and every object has a unique `id`.

## What a record looks like

**User** (`passwordHash` + `salt` are scrypt hashes — never sent to the browser):
```json
{ "id": "user-1", "email": "demo@fitness.app", "passwordHash": "…", "salt": "…",
  "name": "Demo User", "age": 28, "weight": 70, "height": 175, "goalCalories": 2200 }
```

**Food:**
```json
{ "id": "food-001", "name": "Chicken Breast (100g)", "calories": 165,
  "protein": 31, "carbs": 0, "fat": 3.6, "fiber": 0, "sugar": 0, "serving": "100g" }
```

**Exercise:**
```json
{ "id": "ex-001", "name": "Jumping Jacks", "category": "Cardio", "metValue": 8,
  "caloriesPer30Min": 280, "description": "…", "musclesWorked": ["Full Body"],
  "difficulty": "Beginner", "benefits": ["Cardio endurance"] }
```

**Food log entry** (nutrition is a snapshot computed when it was logged):
```json
{ "id": "uuid", "userId": "user-1", "date": "2026-06-10", "foodId": "food-014",
  "foodName": "Apple (1 medium)", "serving": "1 medium (182g)", "quantity": 1,
  "calories": 95, "protein": 0.5, "carbs": 25, "fat": 0.3, "fiber": 4.4,
  "sugar": 19, "createdAt": "…" }
```

**Exercise log entry:**
```json
{ "id": "uuid", "userId": "user-1", "date": "2026-06-10", "exerciseId": "ex-001",
  "exerciseName": "Jumping Jacks", "category": "Cardio", "durationMinutes": 20,
  "weight": 70, "metValue": 8, "caloriesBurned": 187, "createdAt": "…" }
```

## Good to know

- **Auto-seeded:** on first backend start, the catalogs and the demo user are
  created here automatically. New catalog items added to the backend's seed files
  are **merged in** (by `id`) on the next start — your data is never wiped.
- **Snapshots:** log entries store the calories/nutrition computed at the time of
  logging, so changing a catalog item later doesn't rewrite past entries.
- **Don't edit by hand while the server is running** — stop the backend first, or
  your change may be overwritten on the next write.
- **Catalogs come from the seed files.** To add foods/exercises permanently, edit
  `backend/src/seed/foods.seed.ts` / `exercises.seed.ts` rather than these files.

## Reset to a clean slate

1. Stop the backend.
2. Delete `foods.json` and `exercises.json` (they re-seed fresh on next start).
3. Set `food-log.json` and `exercise-log.json` to `[]`.
4. Optionally delete `users.json` to drop all accounts (the demo user is recreated).
5. Start the backend.
