import assert from "node:assert/strict";
import test from "node:test";

import { buildDailyTotals, calculateSummary, filterDrinks, formatDate, formatNumber, sampleDrinks } from "../lib.mjs";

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

test("filterDrinks searches drink names and notes case-insensitively", () => {
  const drinks = [
    { drink: "Water", note: "Desk bottle" },
    { drink: "Coffee", note: "With breakfast" },
    { drink: "Green tea", note: "Afternoon break" }
  ];

  assert.deepEqual(filterDrinks(drinks, "COFFEE"), [drinks[1]]);
  assert.deepEqual(filterDrinks(drinks, "afternoon"), [drinks[2]]);
  assert.deepEqual(filterDrinks(drinks, "  "), drinks);
  assert.deepEqual(filterDrinks(drinks, "juice"), []);
});
