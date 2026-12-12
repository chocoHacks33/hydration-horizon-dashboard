import { buildDrinkCsv, calculateSummary, formatDate, formatNumber, sampleDrinks } from "./lib.mjs";

const rows = document.querySelector("#drink-rows");
const exportButton = document.querySelector("#export-csv");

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

function downloadCsv() {
  const csv = buildDrinkCsv(sampleDrinks);
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "hydration-horizon-log.csv";
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  document.querySelector("#log-summary").textContent = `${sampleDrinks.length} entries exported as CSV`;
}

exportButton.addEventListener("click", downloadCsv);

renderSummary(sampleDrinks);
renderRows(sampleDrinks);
