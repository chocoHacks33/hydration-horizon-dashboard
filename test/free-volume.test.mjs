import test from "node:test";
import assert from "node:assert/strict";
import { freeVolume } from "../free-volume.mjs";

test("Show caffeine-free volume alongside total intake", () => {
  assert.equal(freeVolume([]), "0 ml caffeine-free");
  const entries = [
    {amountMl: 200,caffeineMg: 0},
    {amountMl: 100,caffeineMg: 1}
  ];
  assert.equal(freeVolume(entries), "200 ml caffeine-free");
});
