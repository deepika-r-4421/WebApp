import type { FoodEntry } from '../types';
import { MEALS } from '../utils/helpers';

const CSV_HEADER =
  'date,meal,foodName,servingAmount,servingUnit,calories,protein,carbs,fat,fibre,sugar,saturatedFat,sodium,potassium,calcium,iron,magnesium,zinc,vitaminA,vitaminC,vitaminD,vitaminE,vitaminK,vitaminB6,vitaminB12,folate,cholesterol';

export function getCSVTemplate(): string {
  const example =
    '2024-01-01,Breakfast,Oatmeal,100,g,150,5,28,3,4,1,0.5,5,200,50,2,,,,,,,,,,';
  return `${CSV_HEADER}\n${example}\n`;
}

function parseNum(v: string): number | null {
  if (v === undefined || v.trim() === '') return null;
  const n = parseFloat(v.trim());
  return isNaN(n) ? null : n;
}

export interface CSVParseResult {
  entries: Omit<FoodEntry, 'id'>[];
  errors: string[];
}

export function parseCSV(text: string): CSVParseResult {
  const lines = text
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);

  const entries: Omit<FoodEntry, 'id'>[] = [];
  const errors: string[] = [];

  const mealSet = new Set<string>(MEALS);

  lines.forEach((line, idx) => {
    // Skip header row
    if (idx === 0 && line.startsWith('date')) return;

    const cols = line.split(',');
    const rowNum = idx + 1;

    const date = cols[0]?.trim();
    const meal = cols[1]?.trim();
    const foodName = cols[2]?.trim();
    const servingAmountStr = cols[3]?.trim();
    const servingUnit = cols[4]?.trim();
    const caloriesStr = cols[5]?.trim();
    const proteinStr = cols[6]?.trim();
    const carbsStr = cols[7]?.trim();
    const fatStr = cols[8]?.trim();

    const rowErrors: string[] = [];

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date))
      rowErrors.push(`Row ${rowNum}: invalid date "${date}" (expected YYYY-MM-DD)`);
    if (!meal || !mealSet.has(meal))
      rowErrors.push(`Row ${rowNum}: invalid meal "${meal}" (must be Breakfast, Lunch, Dinner, or Snack)`);
    if (!foodName) rowErrors.push(`Row ${rowNum}: missing food name`);

    const servingAmount = parseNum(servingAmountStr ?? '');
    if (servingAmount === null || servingAmount <= 0)
      rowErrors.push(`Row ${rowNum}: invalid servingAmount "${servingAmountStr}"`);
    if (!servingUnit) rowErrors.push(`Row ${rowNum}: missing servingUnit`);

    const calories = parseNum(caloriesStr ?? '');
    if (calories === null) rowErrors.push(`Row ${rowNum}: missing calories`);
    const protein = parseNum(proteinStr ?? '');
    if (protein === null) rowErrors.push(`Row ${rowNum}: missing protein`);
    const carbs = parseNum(carbsStr ?? '');
    if (carbs === null) rowErrors.push(`Row ${rowNum}: missing carbs`);
    const fat = parseNum(fatStr ?? '');
    if (fat === null) rowErrors.push(`Row ${rowNum}: missing fat`);

    if (rowErrors.length) {
      errors.push(...rowErrors);
      return;
    }

    entries.push({
      date: date!,
      meal: meal as FoodEntry['meal'],
      foodName: foodName!,
      servingAmount: servingAmount!,
      servingUnit: servingUnit!,
      calories: calories!,
      protein: protein!,
      carbs: carbs!,
      fat: fat!,
      fibre: parseNum(cols[9] ?? ''),
      sugar: parseNum(cols[10] ?? ''),
      saturatedFat: parseNum(cols[11] ?? ''),
      sodium: parseNum(cols[12] ?? ''),
      potassium: parseNum(cols[13] ?? ''),
      calcium: parseNum(cols[14] ?? ''),
      iron: parseNum(cols[15] ?? ''),
      magnesium: parseNum(cols[16] ?? ''),
      zinc: parseNum(cols[17] ?? ''),
      vitaminA: parseNum(cols[18] ?? ''),
      vitaminC: parseNum(cols[19] ?? ''),
      vitaminD: parseNum(cols[20] ?? ''),
      vitaminE: parseNum(cols[21] ?? ''),
      vitaminK: parseNum(cols[22] ?? ''),
      vitaminB6: parseNum(cols[23] ?? ''),
      vitaminB12: parseNum(cols[24] ?? ''),
      folate: parseNum(cols[25] ?? ''),
      cholesterol: parseNum(cols[26] ?? ''),
    });
  });

  return { entries, errors };
}
