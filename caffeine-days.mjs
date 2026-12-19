export function caffeineDays(entries) {
  if (!entries.length) return "No entries";
  const dates = new Set(entries.map(entry => entry.date));
  const active = new Set(entries.filter(entry => entry.caffeineMg > 0).map(entry => entry.date));
  return "Caffeine on " + active.size + " of " + dates.size + " logged days";
}
