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

import { everydayDrinks } from "./lib.mjs";

const regular = everydayDrinks(sampleDrinks);
document.querySelector("#regular-drinks").textContent = regular.length
  ? "Every logged day: " + regular.join(", ")
  : "No drink logged every day";
