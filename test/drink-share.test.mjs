import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../drink-share.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Share of weekly intake by drink", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleDrinks).length);
  assert.deepEqual(report([
    { drink: "Tea", amountMl: 100 },
    { drink: "Water", amountMl: 200 },
    { drink: "Water", amountMl: 100 }
  ]), ["Water · 300 ml · 75%", "Tea · 100 ml · 25%"]);
  assert.deepEqual(report([{ drink: "Tea", amountMl: 0 }]), []);
});
