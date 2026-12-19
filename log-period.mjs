export function logPeriod(entries) {
  if (!entries.length) return "No entries";
  const dates = entries.map(entry => entry.date).sort();
  const format = new Intl.DateTimeFormat("en-GB", {
    day: "numeric", month: "short", year: "numeric", timeZone: "UTC"
  });
  return format.formatRange(new Date(dates[0]), new Date(dates.at(-1)));
}
