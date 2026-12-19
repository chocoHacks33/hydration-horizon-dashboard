export function intakeRange(entries) {
  if (!entries.length) return "No entries";
  const days = new Map();
  for (const { date, amountMl } of entries) {
    days.set(date, (days.get(date) ?? 0) + amountMl);
  }
  const totals = [...days.values()];
  return Math.min(...totals) + "–" + Math.max(...totals) + " ml per logged day";
}
