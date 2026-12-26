export function peakCaffeine(entries) {
  const totals = new Map();
  for (const { date, caffeineMg } of entries) {
    totals.set(date, (totals.get(date) ?? 0) + caffeineMg);
  }
  return entries.length ? "Peak day: " + Math.max(...totals.values()) + " mg" : "No days logged";
}
