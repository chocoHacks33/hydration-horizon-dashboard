import test from "node:test";
import assert from "node:assert/strict";
import { peakCaffeine } from "../peak-caffeine.mjs";

test("Report the highest daily caffeine total", () => {
  assert.equal(peakCaffeine([]), "No days logged");
  const entries = [
    {date: "a",caffeineMg: 10},
    {date: "b",caffeineMg: 18},
    {date: "a",caffeineMg: 12}
  ];
  assert.equal(peakCaffeine(entries), "Peak day: 22 mg");
});
