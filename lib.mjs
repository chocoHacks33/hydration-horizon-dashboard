export const sampleDrinks = [
  { id: 1, date: "2026-12-06", time: "08:10", drink: "Water", amountMl: 500, caffeineMg: 0, note: "After waking" },
  { id: 2, date: "2026-12-06", time: "10:15", drink: "Coffee", amountMl: 280, caffeineMg: 95, note: "With breakfast" },
  { id: 3, date: "2026-12-07", time: "09:00", drink: "Water", amountMl: 650, caffeineMg: 0, note: "Desk bottle" },
  { id: 4, date: "2026-12-07", time: "14:20", drink: "Green tea", amountMl: 320, caffeineMg: 30, note: "Afternoon break" },
  { id: 5, date: "2026-12-08", time: "07:45", drink: "Water", amountMl: 750, caffeineMg: 0, note: "Morning training" },
  { id: 6, date: "2026-12-08", time: "12:40", drink: "Sparkling water", amountMl: 330, caffeineMg: 0, note: "With lunch" },
  { id: 7, date: "2026-12-09", time: "08:30", drink: "Coffee", amountMl: 250, caffeineMg: 88, note: "Early meeting" },
  { id: 8, date: "2026-12-09", time: "15:10", drink: "Water", amountMl: 700, caffeineMg: 0, note: "Refill" },
  { id: 9, date: "2026-12-10", time: "09:15", drink: "Herbal tea", amountMl: 360, caffeineMg: 0, note: "Caffeine-free" },
  { id: 10, date: "2026-12-10", time: "13:05", drink: "Water", amountMl: 800, caffeineMg: 0, note: "Lunch and afternoon" },
  { id: 11, date: "2026-12-11", time: "08:50", drink: "Water", amountMl: 600, caffeineMg: 0, note: "Commute bottle" },
  { id: 12, date: "2026-12-11", time: "16:00", drink: "Black tea", amountMl: 300, caffeineMg: 45, note: "Late study session" },
  { id: 13, date: "2026-12-12", time: "09:20", drink: "Water", amountMl: 720, caffeineMg: 0, note: "Slow morning" },
  { id: 14, date: "2026-12-12", time: "13:30", drink: "Coconut water", amountMl: 330, caffeineMg: 0, note: "After a walk" }
];

export function buildDailyTotals(drinks) {
  return drinks.reduce((totals, entry) => {
    totals[entry.date] = (totals[entry.date] ?? 0) + entry.amountMl;
    return totals;
  }, {});
}

export function calculateSummary(drinks) {
  const dailyTotals = buildDailyTotals(drinks);
  const loggedDays = Object.keys(dailyTotals).length;
  const totalMl = drinks.reduce((sum, entry) => sum + entry.amountMl, 0);
  const caffeineMg = drinks.reduce((sum, entry) => sum + entry.caffeineMg, 0);

  return {
    totalMl,
    dailyAverageMl: loggedDays === 0 ? 0 : Math.round(totalMl / loggedDays),
    caffeineMg,
    logCount: drinks.length,
    loggedDays
  };
}

export function formatDate(isoDate, locale = "en-SG") {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "short"
  }).format(new Date(year, month - 1, day));
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-SG").format(value);
}

function isoDayNumber(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return Date.UTC(year, month - 1, day) / 86_400_000;
}

export function calculateHydrationStreak(drinks, benchmarkMl = 900) {
  const dailyEntries = Object.entries(buildDailyTotals(drinks))
    .map(([date, amountMl]) => ({ date, amountMl, dayNumber: isoDayNumber(date) }))
    .sort((left, right) => left.dayNumber - right.dayNumber);

  let run = 0;
  let longestStreak = 0;
  let previousDay = null;

  dailyEntries.forEach((entry) => {
    if (previousDay !== null && entry.dayNumber !== previousDay + 1) run = 0;
    run = entry.amountMl >= benchmarkMl ? run + 1 : 0;
    longestStreak = Math.max(longestStreak, run);
    previousDay = entry.dayNumber;
  });

  return {
    currentStreak: run,
    longestStreak,
    benchmarkMl,
    latestDate: dailyEntries.at(-1)?.date ?? null
  };
}
