# 🎂 Birthday Fit Tracker

A mobile-friendly React + Vite + TypeScript web app to help you stay consistent with fitness and nutrition goals leading up to your birthday. All data is stored locally in your browser using `localStorage` — no backend or API keys required.

---

## Features

- **Daily Step Log** — record your steps with a date picker
- **Food Log** — search from a local food database, select serving size, and see all nutrients scaled to your portion
- **Habit Checklist** — track daily habits: workout 💪, water 💧, sleep 😴, step goal 👟
- **Streak Tracker** — consecutive days with all habits completed
- **7-Day Charts** — steps bar chart and calorie chart with goal lines
- **Progress Summary** — today's steps, weekly average, streaks, calorie progress, and days to birthday
- **Nutrition Dashboard** — macro breakdown, daily nutrient goal progress (22+ nutrients), per-meal totals
- **CSV Bulk Import** — upload food logs in bulk; download a CSV template; clear validation errors shown
- **Data Tables** — view and delete recent step and food entries
- **Settings** — set your birthday, daily step goal, and daily calorie goal
- **"Not available" labelling** — missing nutrient values are clearly labelled, never counted as zero

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or newer
- npm (included with Node.js)

### Install & Run

```bash
# 1. Clone the repository
git clone https://github.com/deepika-r-4421/WebApp.git
cd WebApp

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The production files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

---

## CSV Bulk Food Import

1. Go to the **Food** tab and click **Download Template** to get a sample CSV.
2. Fill in your food entries (one per row).
3. Upload the filled CSV file.
4. Validation errors are shown row-by-row if any data is invalid.

**Required columns:** `date, meal, foodName, servingAmount, servingUnit, calories, protein, carbs, fat`

**Optional columns:** `fibre, sugar, saturatedFat, sodium, potassium, calcium, iron, magnesium, zinc, vitaminA, vitaminC, vitaminD, vitaminE, vitaminK, vitaminB6, vitaminB12, folate, cholesterol`

Leave optional columns blank to mark them as "Not available".

---

## Future API Integration

The nutrition data is currently served from a local mock dataset stored in `localStorage`. The code is structured so you can later replace the mock with a real backend:

1. Create a **server-side proxy endpoint** that holds your API key (e.g. USDA FoodData Central).
2. Replace `searchFoods()` and `getFoodById()` in `src/services/nutritionService.ts` with `fetch()` calls to your backend.
3. **Never expose API keys in frontend code.**

See the note at the bottom of `src/services/nutritionService.ts` for guidance.

---

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- Plain CSS (no UI library)
- `localStorage` for persistence

---

## Project Structure

```
src/
  components/       # UI components
  services/         # Data access (storage, nutritionService)
  types/            # TypeScript interfaces
  utils/            # Helpers (date, CSV, nutrient maths)
```
