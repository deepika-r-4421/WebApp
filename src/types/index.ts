export interface StepEntry {
  id: string;
  date: string; // YYYY-MM-DD
  steps: number;
}

export interface FoodEntry {
  id: string;
  date: string;
  meal: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snack';
  foodName: string;
  servingAmount: number;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fibre: number | null;
  sugar: number | null;
  saturatedFat: number | null;
  sodium: number | null;
  potassium: number | null;
  calcium: number | null;
  iron: number | null;
  magnesium: number | null;
  zinc: number | null;
  vitaminA: number | null;
  vitaminC: number | null;
  vitaminD: number | null;
  vitaminE: number | null;
  vitaminK: number | null;
  vitaminB6: number | null;
  vitaminB12: number | null;
  folate: number | null;
  cholesterol: number | null;
}

export interface HabitEntry {
  id: string;
  date: string;
  workout: boolean;
  water: boolean;
  sleep: boolean;
  stepsGoal: boolean;
}

export interface Settings {
  birthday: string; // YYYY-MM-DD
  dailyStepGoal: number;
  dailyCalorieGoal: number;
}

export interface FoodItem {
  id: string;
  name: string;
  servingSizeG: number;
  servingUnit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fibre: number | null;
  sugar: number | null;
  saturatedFat: number | null;
  sodium: number | null;
  potassium: number | null;
  calcium: number | null;
  iron: number | null;
  magnesium: number | null;
  zinc: number | null;
  vitaminA: number | null;
  vitaminC: number | null;
  vitaminD: number | null;
  vitaminE: number | null;
  vitaminK: number | null;
  vitaminB6: number | null;
  vitaminB12: number | null;
  folate: number | null;
  cholesterol: number | null;
}
