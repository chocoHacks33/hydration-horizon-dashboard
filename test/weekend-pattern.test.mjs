import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../weekend-pattern.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Weekday and weekend averages", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleDrinks).length);
  assert.deepEqual(report([
    { date: "2026-12-12", amountMl: 100 },
    { date: "2026-12-12", amountMl: 200 },
    { date: "2026-12-13", amountMl: 500 },
    { date: "2026-12-14", amountMl: 250 }
  ]), ["Weekend · 400 ml/day · logged days: 2", "Weekday · 250 ml/day · logged days: 1"]);
});
