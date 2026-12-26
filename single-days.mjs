export function singleDays(entries) {
  const counts = new Map();
  for (const { date } of entries) {
    counts.set(date, (counts.get(date) ?? 0) + 1);
  }
  return "Single-entry days: " + [...counts.values()].filter(n => n === 1).length;
}
