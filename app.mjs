import { calculateSummary, formatDate, formatNumber, sampleDrinks } from "./lib.mjs";

const rows = document.querySelector("#drink-rows");

function renderSummary(drinks) {
  const summary = calculateSummary(drinks);
  document.querySelector("#total-intake").textContent = `${formatNumber(summary.totalMl)} ml`;
  document.querySelector("#daily-average").textContent = `${formatNumber(summary.dailyAverageMl)} ml`;
  document.querySelector("#caffeine-total").textContent = `${formatNumber(summary.caffeineMg)} mg`;
  document.querySelector("#log-count").textContent = String(summary.logCount);
  document.querySelector("#log-summary").textContent = `${summary.logCount} entries across ${summary.loggedDays} days`;
}

function renderRows(drinks) {
  rows.replaceChildren(
    ...drinks.map((entry) => {
      const row = document.createElement("tr");
      const values = [
        formatDate(entry.date),
        entry.time,
        entry.drink,
        `${formatNumber(entry.amountMl)} ml`,
        `${formatNumber(entry.caffeineMg)} mg`,
        entry.note
      ];

      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      return row;
    })
  );
}

renderSummary(sampleDrinks);
renderRows(sampleDrinks);

if (typeof ResizeObserver !== "undefined") {
  const viewport = document.querySelector(".table-wrap");
  const hint = document.querySelector("#scroll-help");

  function updateScrollHelp() {
    const overflow = viewport.scrollWidth > viewport.clientWidth;
    hint.hidden = !overflow;
    if (overflow) {
      viewport.tabIndex = 0;
      viewport.setAttribute("aria-describedby", hint.id);
    } else {
      viewport.removeAttribute("tabindex");
      viewport.removeAttribute("aria-describedby");
    }
  }

  updateScrollHelp();
  const observer = new ResizeObserver(updateScrollHelp);
  observer.observe(viewport);
  observer.observe(viewport.querySelector("table"));
}
