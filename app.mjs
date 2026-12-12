import {
  calculateSummary,
  filterDrinksByType,
  formatDate,
  formatNumber,
  getDrinkTypes,
  sampleDrinks
} from "./lib.mjs";

const rows = document.querySelector("#drink-rows");
const drinkFilter = document.querySelector("#drink-filter");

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

function renderDashboard() {
  const visibleDrinks = filterDrinksByType(sampleDrinks, drinkFilter.value);
  renderSummary(visibleDrinks);
  renderRows(visibleDrinks);
}

getDrinkTypes(sampleDrinks).forEach((drinkType) => {
  const option = document.createElement("option");
  option.value = drinkType;
  option.textContent = drinkType;
  drinkFilter.append(option);
});

drinkFilter.addEventListener("change", renderDashboard);
renderDashboard();
