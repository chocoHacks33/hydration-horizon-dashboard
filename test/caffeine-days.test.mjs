import test from "node:test";
import assert from "node:assert/strict";
import { caffeineDays as describe } from "../caffeine-days.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Count days with caffeine intake", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "date": "a",
      "caffeineMg": 30
    },
    {
      "date": "a",
      "caffeineMg": 20
    },
    {
      "date": "b",
      "caffeineMg": 0
    }
  ]), "Caffeine on 1 of 2 logged days");
  assert.doesNotMatch(describe(sampleDrinks), /NaN|Infinity|undefined/);
});
