import test from "node:test";
import assert from "node:assert/strict";
import { drinkVariety } from "../drink-variety.mjs";

test("Count distinct drinks ignoring case and surrounding spaces", () => {
  assert.equal(drinkVariety([]), "Drink types: 0");
  const entries = [
    {drink: " Water "},
    {drink: "water"},
    {drink: "Tea"}
  ];
  assert.equal(drinkVariety(entries), "Drink types: 2");
});
