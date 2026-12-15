import { sampleDrinks } from "./lib.mjs";

export function report(entries) {
  const groups = new Map();
  for (const { date, amountMl } of entries) {
    const weekday = new Date(date + "T00:00:00Z").getUTCDay();
    const key = weekday === 0 || weekday === 6 ? "Weekend" : "Weekday";
    const group = groups.get(key) ?? { days: new Set(), ml: 0 };
    group.days.add(date);
    group.ml += amountMl;
    groups.set(key, group);
  }
  return [...groups].map(([label, { days, ml }]) =>
    `${label} · ${Math.round(ml / days.size)} ml/day · logged days: ${days.size}`);
}

if (typeof document !== "undefined") {
  const lines = report(sampleDrinks);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "weekend-pattern");
  const heading = document.createElement("h2");
  heading.id = "weekend-pattern";
  heading.textContent = "Weekday and weekend averages";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
