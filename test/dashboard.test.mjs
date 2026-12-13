import assert from "node:assert/strict";
import test from "node:test";

import { buildDailyTotals, calculateSummary, formatDate, formatNumber, sampleDrinks, sortDrinks } from "../lib.mjs";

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

test("sortDrinks supports useful log orders without mutating input", () => {
  const drinks = [
    { id: 1, date: "2026-12-12", time: "09:00", amountMl: 250, caffeineMg: 80 },
    { id: 2, date: "2026-12-11", time: "16:00", amountMl: 700, caffeineMg: 0 },
    { id: 3, date: "2026-12-12", time: "08:00", amountMl: 400, caffeineMg: 35 }
  ];

  assert.deepEqual(sortDrinks(drinks, "chronological").map(({ id }) => id), [2, 3, 1]);
  assert.deepEqual(sortDrinks(drinks, "newest").map(({ id }) => id), [1, 3, 2]);
  assert.deepEqual(sortDrinks(drinks, "amount-desc").map(({ id }) => id), [2, 3, 1]);
  assert.deepEqual(sortDrinks(drinks, "caffeine-desc").map(({ id }) => id), [1, 3, 2]);
  assert.deepEqual(drinks.map(({ id }) => id), [1, 2, 3]);
});
