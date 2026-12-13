import { calculateSummary, filterDrinks, formatDate, formatNumber, sampleDrinks } from "./lib.mjs";

const rows = document.querySelector("#drink-rows");
const searchInput = document.querySelector("#log-search");

function renderSummary(drinks) {
  const summary = calculateSummary(drinks);
  document.querySelector("#total-intake").textContent = `${formatNumber(summary.totalMl)} ml`;
  document.querySelector("#daily-average").textContent = `${formatNumber(summary.dailyAverageMl)} ml`;
  document.querySelector("#caffeine-total").textContent = `${formatNumber(summary.caffeineMg)} mg`;
  document.querySelector("#log-count").textContent = String(summary.logCount);
  document.querySelector("#log-summary").textContent = `${summary.logCount} entries across ${summary.loggedDays} days`;
}

function renderRows(drinks) {
  if (drinks.length === 0) {
    const emptyRow = document.createElement("tr");
    emptyRow.className = "empty-row";
    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 6;
    emptyCell.textContent = "No drinks match that search.";
    emptyRow.append(emptyCell);
    rows.replaceChildren(emptyRow);
    return;
  }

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

function renderSearchResults() {
  const matches = filterDrinks(sampleDrinks, searchInput.value);
  renderRows(matches);
  document.querySelector("#log-summary").textContent = searchInput.value.trim()
    ? `${matches.length} of ${sampleDrinks.length} entries shown`
    : `${sampleDrinks.length} entries across ${calculateSummary(sampleDrinks).loggedDays} days`;
}

renderSummary(sampleDrinks);
renderRows(sampleDrinks);
searchInput.addEventListener("input", renderSearchResults);
