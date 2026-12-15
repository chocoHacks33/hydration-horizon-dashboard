import assert from "node:assert/strict";
import test from "node:test";
import { sampleDrinks } from "../lib.mjs";

test("sample records have unique IDs and usable measurements", () => {
  const ids = new Set();
  for (const entry of sampleDrinks) {
    assert.ok(Number.isInteger(entry.id) && !ids.has(entry.id), JSON.stringify(entry));
    ids.add(entry.id);
    assert.ok(entry.drink.trim().length);
    assert.ok(Number.isFinite(entry.amountMl) && entry.amountMl > 0);
    assert.ok(Number.isFinite(entry.caffeineMg) && entry.caffeineMg >= 0);
  }
});

test("the default log covers a full week in chronological order", () => {
  const stamps = sampleDrinks.map(({ date, time }) => {
    const stamp = date + "T" + time + ":00.000Z";
    assert.equal(new Date(stamp).toISOString(), stamp);
    return stamp;
  });
  assert.deepEqual(stamps, [...stamps].sort());
  const dates = [...new Set(sampleDrinks.map(entry => entry.date))];
  assert.equal(dates.length, 7);
  assert.equal(Date.parse(dates.at(-1)) - Date.parse(dates[0]), 6 * 86400000);
});
