export function morningVolume(entries) {
  if (!entries.length) return "No entries";
  const morning = entries.filter(({ time }) => time < "12:00");
  const ml = morning.reduce((sum, entry) => sum + entry.amountMl, 0);
  return ml + " ml before noon";
}
