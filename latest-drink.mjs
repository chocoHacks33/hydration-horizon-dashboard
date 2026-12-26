export function latestDrink(entries) {
  if (!entries.length) return "No drinks logged";
  const stamp = e => e.date + "T" + e.time;
  const latest = entries.reduce((a, b) => stamp(a) >= stamp(b) ? a : b);
  return "Latest: " + latest.drink + " · " + latest.date + " " + latest.time;
}
