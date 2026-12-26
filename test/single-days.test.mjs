import test from "node:test";
import assert from "node:assert/strict";
import { singleDays } from "../single-days.mjs";

test("Flag dates with just one drink behind the daily average", () => {
  assert.equal(singleDays([]), "Single-entry days: 0");
  const entries = [
    {date: "a"},
    {date: "b"},
    {date: "a"}
  ];
  assert.equal(singleDays(entries), "Single-entry days: 1");
});
