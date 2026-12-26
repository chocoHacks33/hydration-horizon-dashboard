export function drinkVariety(entries) {
  const names = entries.map(e => e.drink.trim().toLowerCase());
  return "Drink types: " + new Set(names.filter(Boolean)).size;
}
