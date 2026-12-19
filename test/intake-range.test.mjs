import test from "node:test";
import assert from "node:assert/strict";
import { intakeRange as describe } from "../intake-range.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Show the range of logged daily totals", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "date": "a",
      "amountMl": 200
    },
    {
      "date": "b",
      "amountMl": 300
    },
    {
      "date": "a",
      "amountMl": 250
    }
  ]), "300–450 ml per logged day");
  assert.doesNotMatch(describe(sampleDrinks), /NaN|Infinity|undefined/);
});
