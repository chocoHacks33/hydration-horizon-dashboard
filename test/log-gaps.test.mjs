import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../log-gaps.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Longest gaps between same-day entries", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleDrinks).length);
  const date = "2026-12-10";
  const gaps = report([
    { date, time: "12:10" }, { date, time: "09:50" },
    { date: "2026-12-11", time: "08:30" }
  ]);
  assert.equal(gaps.length, 1);
  assert.match(gaps[0], /140 min/);
});
