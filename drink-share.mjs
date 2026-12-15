import { sampleDrinks } from "./lib.mjs";

export function report(entries) {
  const volumes = new Map();
  let total = 0;
  for (const { drink, amountMl } of entries) {
    volumes.set(drink, (volumes.get(drink) ?? 0) + amountMl);
    total += amountMl;
  }
  if (!total) return [];
  return [...volumes]
    .sort((a, b) => b[1] - a[1])
    .map(([drink, ml]) => `${drink} · ${ml} ml · ${Math.round(100 * ml / total)}%`);
}

if (typeof document !== "undefined") {
  const lines = report(sampleDrinks);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "drink-share");
  const heading = document.createElement("h2");
  heading.id = "drink-share";
  heading.textContent = "Share of weekly intake by drink";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
