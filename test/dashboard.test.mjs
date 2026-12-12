import assert from "node:assert/strict";
import test from "node:test";

import {
  buildDailyTotals,
  calculateHydrationStreak,
  calculateSummary,
  formatDate,
  formatNumber,
  sampleDrinks
} from "../lib.mjs";

test("calculateSummary totals intake and caffeine", () => {
  const summary = calculateSummary([
    { date: "2026-12-11", amountMl: 500, caffeineMg: 0 },
    { date: "2026-12-11", amountMl: 250, caffeineMg: 80 },
    { date: "2026-12-12", amountMl: 700, caffeineMg: 0 }
  ]);

  assert.equal(summary.totalMl, 1450);
  assert.equal(summary.caffeineMg, 80);
  assert.equal(summary.logCount, 3);
});

test("daily average uses unique logged dates", () => {
  const summary = calculateSummary([
    { date: "2026-12-11", amountMl: 500, caffeineMg: 0 },
    { date: "2026-12-11", amountMl: 300, caffeineMg: 0 },
    { date: "2026-12-12", amountMl: 600, caffeineMg: 0 }
  ]);

  assert.equal(summary.loggedDays, 2);
  assert.equal(summary.dailyAverageMl, 700);
});

test("empty summaries avoid division by zero", () => {
  assert.deepEqual(calculateSummary([]), {
    totalMl: 0,
    dailyAverageMl: 0,
    caffeineMg: 0,
    logCount: 0,
    loggedDays: 0
  });
});

test("buildDailyTotals groups entries by ISO date", () => {
  const totals = buildDailyTotals(sampleDrinks);

  assert.equal(Object.keys(totals).length, 7);
  assert.equal(totals["2026-12-06"], 780);
  assert.equal(totals["2026-12-12"], 1050);
});

test("date and number formatters produce readable labels", () => {
  assert.match(formatDate("2026-12-12"), /12 Dec/);
  assert.equal(formatNumber(12345), "12,345");
});

test("hydration streaks group unordered entries and count consecutive dates", () => {
  const result = calculateHydrationStreak([
    { date: "2026-12-12", amountMl: 950 },
    { date: "2026-12-10", amountMl: 500 },
    { date: "2026-12-11", amountMl: 900 },
    { date: "2026-12-10", amountMl: 450 }
  ], 900);

  assert.equal(result.currentStreak, 3);
  assert.equal(result.longestStreak, 3);
  assert.equal(result.latestDate, "2026-12-12");
});

test("a missed benchmark or calendar gap resets the current streak", () => {
  const result = calculateHydrationStreak([
    { date: "2026-12-07", amountMl: 900 },
    { date: "2026-12-08", amountMl: 1000 },
    { date: "2026-12-10", amountMl: 950 },
    { date: "2026-12-11", amountMl: 400 }
  ], 900);

  assert.equal(result.currentStreak, 0);
  assert.equal(result.longestStreak, 2);
});
