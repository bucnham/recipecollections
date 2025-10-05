// Utility to parse and combine ingredients from multiple recipes

interface ParsedIngredient {
  quantity: number | null;
  unit: string;
  name: string;
  original: string;
}

interface CombinedIngredient {
  name: string;
  quantity: number | null;
  unit: string;
  originalStrings: string[];
}

// Common cooking units
const UNITS = [
  'cup', 'cups',
  'tablespoon', 'tablespoons', 'tbsp', 'tbs',
  'teaspoon', 'teaspoons', 'tsp',
  'ounce', 'ounces', 'oz',
  'pound', 'pounds', 'lb', 'lbs',
  'gram', 'grams', 'g',
  'kilogram', 'kilograms', 'kg',
  'milliliter', 'milliliters', 'ml',
  'liter', 'liters', 'l',
  'clove', 'cloves',
  'piece', 'pieces',
  'whole', 'medium', 'large', 'small',
  'can', 'cans',
  'package', 'packages',
  'bunch', 'bunches',
];

// Convert fractions to decimals
function parseFraction(fraction: string): number {
  if (fraction.includes('/')) {
    const [numerator, denominator] = fraction.split('/').map(n => parseFloat(n));
    return numerator / denominator;
  }
  return parseFloat(fraction);
}

// Parse a single ingredient string
export function parseIngredient(ingredientStr: string): ParsedIngredient {
  const original = ingredientStr.trim();
  let remaining = original.toLowerCase();
  
  // Extract quantity (supports: "2", "1.5", "1/2", "1½", "1 1/2")
  let quantity: number | null = null;
  const quantityMatch = remaining.match(/^(\d+(?:\.\d+)?|\d+\s*\/\s*\d+|½|⅓|⅔|¼|¾|⅕|⅖|⅗|⅘|⅙|⅚|⅛|⅜|⅝|⅞)(\s+(\d+(?:\.\d+)?|\d+\s*\/\s*\d+))?/);
  
  if (quantityMatch) {
    const wholeNumber = quantityMatch[1];
    const fraction = quantityMatch[3];
    
    // Handle unicode fractions
    const unicodeFractions: Record<string, number> = {
      '½': 0.5, '⅓': 1/3, '⅔': 2/3, '¼': 0.25, '¾': 0.75,
      '⅕': 0.2, '⅖': 0.4, '⅗': 0.6, '⅘': 0.8,
      '⅙': 1/6, '⅚': 5/6, '⅛': 0.125, '⅜': 0.375, '⅝': 0.625, '⅞': 0.875
    };
    
    quantity = unicodeFractions[wholeNumber] || parseFraction(wholeNumber);
    if (fraction) {
      quantity += parseFraction(fraction);
    }
    
    remaining = remaining.substring(quantityMatch[0].length).trim();
  }
  
  // Extract unit
  let unit = '';
  for (const u of UNITS) {
    if (remaining.startsWith(u + ' ') || remaining === u) {
      unit = u;
      remaining = remaining.substring(u.length).trim();
      break;
    }
  }
  
  // The rest is the ingredient name
  const name = remaining.trim() || original;
  
  return {
    quantity,
    unit,
    name,
    original
  };
}

// Normalize unit names for comparison
function normalizeUnit(unit: string): string {
  const unitMap: Record<string, string> = {
    'cup': 'cup', 'cups': 'cup',
    'tablespoon': 'tbsp', 'tablespoons': 'tbsp', 'tbsp': 'tbsp', 'tbs': 'tbsp',
    'teaspoon': 'tsp', 'teaspoons': 'tsp', 'tsp': 'tsp',
    'ounce': 'oz', 'ounces': 'oz', 'oz': 'oz',
    'pound': 'lb', 'pounds': 'lb', 'lb': 'lb', 'lbs': 'lb',
    'gram': 'g', 'grams': 'g', 'g': 'g',
    'kilogram': 'kg', 'kilograms': 'kg', 'kg': 'kg',
    'milliliter': 'ml', 'milliliters': 'ml', 'ml': 'ml',
    'liter': 'l', 'liters': 'l', 'l': 'l',
    'clove': 'clove', 'cloves': 'clove',
  };
  return unitMap[unit.toLowerCase()] || unit.toLowerCase();
}

// Normalize ingredient name for comparison
function normalizeIngredientName(name: string): string {
  return name
    .toLowerCase()
    .replace(/\(.*?\)/g, '') // Remove parentheses
    .replace(/,.*$/, '') // Remove everything after comma
    .replace(/\s+/g, ' ') // Normalize spaces
    .trim();
}

// Combine ingredients from multiple recipes
export function combineIngredients(ingredients: string[]): CombinedIngredient[] {
  const parsed = ingredients.map(parseIngredient);
  const combined = new Map<string, CombinedIngredient>();
  
  for (const ingredient of parsed) {
    const normalizedName = normalizeIngredientName(ingredient.name);
    const normalizedUnit = normalizeUnit(ingredient.unit);
    const key = `${normalizedName}|${normalizedUnit}`;
    
    if (combined.has(key)) {
      const existing = combined.get(key)!;
      if (ingredient.quantity !== null && existing.quantity !== null) {
        existing.quantity += ingredient.quantity;
      }
      existing.originalStrings.push(ingredient.original);
    } else {
      combined.set(key, {
        name: ingredient.name,
        quantity: ingredient.quantity,
        unit: ingredient.unit,
        originalStrings: [ingredient.original],
      });
    }
  }
  
  return Array.from(combined.values()).sort((a, b) => a.name.localeCompare(b.name));
}

// Format a combined ingredient for display
export function formatIngredient(ingredient: CombinedIngredient): string {
  const { quantity, unit, name } = ingredient;
  
  if (quantity === null) {
    return name;
  }
  
  const formattedQuantity = quantity % 1 === 0 
    ? quantity.toString() 
    : quantity.toFixed(2).replace(/\.?0+$/, '');
  
  if (unit) {
    return `${formattedQuantity} ${unit} ${name}`;
  }
  
  return `${formattedQuantity} ${name}`;
}
