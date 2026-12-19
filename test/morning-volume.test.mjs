import test from "node:test";
import assert from "node:assert/strict";
import { morningVolume as describe } from "../morning-volume.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Show intake before noon", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "time": "12:00",
      "amountMl": 50
    },
    {
      "time": "09:30",
      "amountMl": 300
    }
  ]), "300 ml before noon");
  assert.doesNotMatch(describe(sampleDrinks), /NaN|Infinity|undefined/);
});
