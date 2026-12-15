import assert from "node:assert/strict";
import test from "node:test";
import { report } from "../caffeine-density.mjs";
import { sampleDrinks } from "../lib.mjs";

test("Caffeine per 100 ml", () => {
  assert.deepEqual(report([]), []);
  assert.ok(report(sampleDrinks).length);
  assert.deepEqual(report([
    { drink: "Tea", amountMl: 100, caffeineMg: 20 },
    { drink: "Tea", amountMl: 300, caffeineMg: 30 },
    { drink: "Coffee", amountMl: 0, caffeineMg: 20 },
    { drink: "Water", amountMl: 300, caffeineMg: 0 }
  ]), ["Tea · 12.5 mg/100 ml"]);
});
