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
        ["Date", formatDate(entry.date)],
        ["Time", entry.time],
        ["Drink", entry.drink],
        ["Amount", `${formatNumber(entry.amountMl)} ml`],
        ["Caffeine", `${formatNumber(entry.caffeineMg)} mg`],
        ["Note", entry.note]
      ];

      values.forEach(([label, value]) => {
        const cell = document.createElement("td");
        cell.dataset.label = label;
        cell.textContent = value;
        row.append(cell);
      });
      return row;
    })
  );
}

renderSummary(sampleDrinks);
renderRows(sampleDrinks);
