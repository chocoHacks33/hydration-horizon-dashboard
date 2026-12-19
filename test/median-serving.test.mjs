import test from "node:test";
import assert from "node:assert/strict";
import { medianServing as describe } from "../median-serving.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Report median drink size", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "amountMl": 900
    },
    {
      "amountMl": 100
    },
    {
      "amountMl": 300
    },
    {
      "amountMl": 200
    }
  ]), "Median serving: 250 ml");
  assert.doesNotMatch(describe(sampleDrinks), /NaN|Infinity|undefined/);
});
