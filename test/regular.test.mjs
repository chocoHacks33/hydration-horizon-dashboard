import test from "node:test";
import assert from "node:assert/strict";
import { everydayDrinks } from "../lib.mjs";

test("presence across logged days ignores duplicate servings and case", () => {
  const rows = [
    { date: "2026-12-06", drink: " Water " },
    { date: "2026-12-06", drink: "Tea" },
    { date: "2026-12-06", drink: "Tea" },
    { date: "2026-12-08", drink: "water" }
  ];
  assert.deepEqual(everydayDrinks(rows), ["Water"]);
  assert.deepEqual(everydayDrinks([]), []);
});
