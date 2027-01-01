import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { sampleDrinks, formatDate, formatNumber } from "../lib.mjs";

test("render every drink in header order against the page IDs", async t => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const nodes = new Map();
  function element() {
    return {
      children: [],
      append(child) { this.children.push(child); },
      replaceChildren(...children) { this.children = children; }
    };
  }
  globalThis.document = {
    createElement: element,
    querySelector(selector) {
      assert.ok(html.includes('id="' + selector.slice(1) + '"'), selector);
      if (!nodes.has(selector)) nodes.set(selector, element());
      return nodes.get(selector);
    }
  };
  t.after(() => { delete globalThis.document; });
  await import("../app.mjs");
  const rows = nodes.get("#drink-rows").children;
  assert.equal(rows.length, sampleDrinks.length);
  assert.equal(nodes.get("#log-count").textContent, String(rows.length));
  rows.forEach((row, i) => {
    const drink = sampleDrinks[i];
    assert.deepEqual(row.children.map(cell => cell.textContent), [
      formatDate(drink.date), drink.time, drink.drink,
      formatNumber(drink.amountMl) + " ml", formatNumber(drink.caffeineMg) + " mg", drink.note
    ]);
  });
});
