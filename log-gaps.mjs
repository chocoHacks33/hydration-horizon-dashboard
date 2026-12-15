import { sampleDrinks, formatDate } from "./lib.mjs";

export function report(entries) {
  const ordered = [...entries].sort((a, b) =>
    (a.date + a.time).localeCompare(b.date + b.time));
  const minutes = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  const gaps = [];
  for (let i = 1; i < ordered.length; i++) {
    const previous = ordered[i - 1];
    const current = ordered[i];
    if (previous.date !== current.date) continue;
    const duration = minutes(current.time) - minutes(previous.time);
    if (duration > 0) gaps.push({ previous, current, duration });
  }
  return gaps.sort((a, b) => b.duration - a.duration).slice(0, 3)
    .map(({ previous, current, duration }) =>
      `${formatDate(current.date)} · ${previous.time}–${current.time} · ${duration} min`);
}

if (typeof document !== "undefined") {
  const lines = report(sampleDrinks);
  const panel = document.createElement("section");
  panel.className = "panel";
  panel.setAttribute("aria-labelledby", "log-gaps");
  const heading = document.createElement("h2");
  heading.id = "log-gaps";
  heading.textContent = "Longest gaps between same-day entries";
  const list = document.createElement("ul");
  for (const line of lines) {
    const item = document.createElement("li");
    item.textContent = line;
    list.append(item);
  }
  panel.append(heading, list);
  if (lines.length) document.querySelector("main").append(panel);
}
