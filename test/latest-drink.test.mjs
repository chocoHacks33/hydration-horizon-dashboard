import test from "node:test";
import assert from "node:assert/strict";
import { latestDrink } from "../latest-drink.mjs";

test("Identify the latest drink regardless of log order", () => {
  assert.equal(latestDrink([]), "No drinks logged");
  const entries = [
    {date: "2026-01-02",time: "08:00",drink: "Tea"},
    {date: "2026-01-01",time: "23:00"}
  ];
  assert.equal(latestDrink(entries), "Latest: Tea · 2026-01-02 08:00");
});
