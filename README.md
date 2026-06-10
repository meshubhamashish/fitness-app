# 🏋️ Fitness Tracker

A full-stack fitness tracking web app — log your meals and workouts, watch
calories-in vs calories-burned, and track your macros on a daily dashboard.

- **Frontend:** Angular 17 (standalone components) + Angular Material + ng2-charts
- **Backend:** NestJS REST API
- **Storage:** Plain JSON files in `/data` (no database)

---

## 📁 Project Structure

```
fitness-app/
├── frontend/        # Angular app (port 4200)
├── backend/         # NestJS API (port 3000)
└── data/            # JSON storage (auto-seeded on first run)
    ├── users.json
    ├── foods.json         # food catalog (105 foods)
    ├── exercises.json     # exercise catalog (52 exercises)
    ├── food-log.json
    └── exercise-log.json
```

The `/data` files are read/written by the backend via a generic, injectable
`JsonStorageService`. On first run, `foods.json`, `exercises.json` and
`users.json` are auto-seeded if missing (see `backend/src/seed/`).

---

## 🚀 How to Run This Project

> **Prerequisites:** Node.js 18+ (or 20+) and npm. You need **two terminals** —
> one for the backend API, one for the frontend.

### Step 1 — Start the backend (Terminal 1)

```bash
cd backend
npm install          # first time only
npm run start:dev    # starts the API in watch mode
```

- API runs on **http://localhost:3000**.
- CORS is pre-configured for the Angular dev server (`http://localhost:4200`).
- On first launch it auto-seeds `foods.json`, `exercises.json` and `users.json`
  into `../data/`. New catalog items added later are **merged** in on restart
  without wiping your data.

### Step 2 — Start the frontend (Terminal 2)

```bash
cd frontend
npm install          # first time only
npm start            # alias for `ng serve`
```

- App runs on **http://localhost:4200** and talks to the API on port 3000.
- Open http://localhost:4200 in your browser.

### Step 3 — Log in

Use the pre-seeded demo account, or create your own with **Sign up**:

```
email:    demo@fitness.app
password: demo1234
```

---

## 🛠️ Troubleshooting

**`zsh: command not found: ng`** — the Angular CLI is installed locally, not
globally. Use `npm start` (or `npx ng serve`) from the `frontend/` folder
instead of the bare `ng` command.

**`zsh: bus error` when running `ng serve` (Apple Silicon / M-series Macs)** —
this happens when your active Node is the **x64** build running under Rosetta:
its esbuild binary (`@esbuild/darwin-x64`) crashes under emulation. Fix it by
running the frontend with a **native arm64** Node. If you have Homebrew's arm64
Node, do this in the frontend terminal (session-local, doesn't change your
global default):

```bash
cd frontend
export PATH="/opt/homebrew/bin:$PATH"   # prepend arm64 node for THIS shell only
rm -rf node_modules package-lock.json   # one-time: re-pull the arm64 esbuild
npm install
npm start
```

> Check your Node arch with `node -p process.arch` (should be `arm64` on M-series).
> Always run `npm install` for the frontend with arm64 Node, or it re-pulls the
> broken x64 esbuild.

---

## 🧭 Pages

| Route            | Description                                                   |
| ---------------- | ------------------------------------------------------------- |
| `/dashboard`     | Daily overview: calorie ring, macros, today's logs, status    |
| `/food-log`      | Search foods, set quantity, auto-calc nutrition, running totals |
| `/exercise-log`  | Search/filter exercises, log duration, auto-calc burn         |
| `/foods`         | Browse the food catalog (card view) + add custom foods        |
| `/exercises`     | Exercise library with category filters & difficulty badges    |
| `/profile`       | Name, age, weight, height, calorie goal + live BMI            |

---

## 👤 Accounts & Login

The app now supports **multiple profiles** with signup / login / logout.

- **Sign up** creates a new account (email + password, plus profile details).
- **Log in** loads that user's own food log, exercise log, dashboard and profile.
- **Log out** from the avatar menu in the top-right.
- Passwords are hashed (Node `crypto` scrypt) in `users.json` — never returned to the client.
- The session is kept in the browser's `localStorage` (no JWT — this is a simplified, no-DB demo).

**Demo account (pre-seeded with the sample data):**

```
email:    demo@fitness.app
password: demo1234
```

> Each user's logs are isolated by `userId`, so two accounts never see each other's data.

## 🔌 API Endpoints

**Auth**
- `POST /auth/signup` → `{ user }`  · body: `{ email, password, name, age?, weight?, height?, goalCalories? }`
- `POST /auth/login`  → `{ user }`  · body: `{ email, password }`

**Foods**
- `GET /foods` · `GET /foods/:id` · `POST /foods` · `PUT /foods/:id` · `DELETE /foods/:id`

**Exercises**
- `GET /exercises` · `GET /exercises?category=Cardio` · `GET /exercises/:id` · `POST /exercises`

**Food Log**
- `GET /food-log?userId=&date=YYYY-MM-DD` · `POST /food-log` · `DELETE /food-log/:id`

**Exercise Log**
- `GET /exercise-log?userId=&date=YYYY-MM-DD` · `POST /exercise-log` · `DELETE /exercise-log/:id`

**Users / Profile**
- `GET /users/:id` · `PUT /users/:id`

**Dashboard**
- `GET /dashboard/summary?userId=&date=YYYY-MM-DD`
  → `{ caloriesConsumed, caloriesBurned, netCalories, protein, carbs, fat, fiber, goalCalories, exerciseSessions, foodEntries, status }`

---

## 🔥 Calorie Burn Formula

Calories burned use the MET formula:

```
Calories = MET × weight(kg) × duration(hours)
```

The weight comes from the exercise-log request if provided, otherwise from the
user's saved profile (defaults to 70 kg).

---

## ⚙️ Notes

- **Accounts:** multi-user via signup/login; the pre-seeded `user-1`
  (`demo@fitness.app`) holds the sample data. Each user's logs are isolated.
- **Dates:** all logs are stamped `YYYY-MM-DD` and default to today.
- **Persistence:** writes are synchronous (`fs.writeFileSync`) so concurrent
  requests can't corrupt a file mid-write.
- To reset the app, delete the generated files in `/data` (they re-seed on the
  next backend start).
