import test from "node:test";
import assert from "node:assert/strict";
import { logPeriod as describe } from "../log-period.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Derive the hydration period from logged dates", () => {
  assert.equal(describe([]), "No entries");
  assert.equal(describe([
    {
      "date": "2027-01-01"
    },
    {
      "date": "2026-12-31"
    }
  ]).replace(/\s+/g, " "), "31 Dec 2026 – 1 Jan 2027");
  assert.doesNotMatch(describe(sampleDrinks), /NaN|Infinity|undefined/);
});
