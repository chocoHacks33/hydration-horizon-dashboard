import { sampleDrinks } from "./lib.mjs";

export function report(entries) {
  const drinks = new Map();
  for (const { drink, amountMl, caffeineMg } of entries) {
    if (amountMl <= 0) continue;
    const sum = drinks.get(drink) ?? { mg: 0, ml: 0 };
    sum.mg += caffeineMg;
    sum.ml += amountMl;
    drinks.set(drink, sum);
  }
  return [...drinks].filter(([, sum]) => sum.mg > 0)
    .map(([name, { mg, ml }]) => `${name} · ${(100 * mg / ml).toFixed(1)} mg/100 ml`);
}

if (typeof document !== "undefined") {
  const lines = report(sampleDrinks);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "caffeine-density");
  const heading = document.createElement("h2");
  heading.id = "caffeine-density";
  heading.textContent = "Caffeine per 100 ml";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
