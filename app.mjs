import { buildDailySeries, calculateSummary, formatDate, formatNumber, sampleDrinks } from "./lib.mjs";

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

function renderChart(drinks) {
  const series = buildDailySeries(drinks);
  const maxAmount = Math.max(...series.map((day) => day.amountMl), 1);
  const chart = document.querySelector("#intake-chart");

  chart.replaceChildren(
    ...series.map((day) => {
      const item = document.createElement("li");
      const value = document.createElement("strong");
      const bar = document.createElement("div");
      const fill = document.createElement("span");
      const label = document.createElement("small");
      const dateLabel = formatDate(day.date);

      value.textContent = `${formatNumber(day.amountMl)} ml`;
      bar.className = "chart-bar";
      bar.setAttribute("role", "progressbar");
      bar.setAttribute("aria-label", `${dateLabel}: ${formatNumber(day.amountMl)} millilitres`);
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", String(maxAmount));
      bar.setAttribute("aria-valuenow", String(day.amountMl));
      fill.style.height = `${Math.max(8, Math.round((day.amountMl / maxAmount) * 100))}%`;
      fill.setAttribute("aria-hidden", "true");
      label.textContent = dateLabel;
      bar.append(fill);
      item.append(value, bar, label);
      return item;
    })
  );
}

renderSummary(sampleDrinks);
renderRows(sampleDrinks);
renderChart(sampleDrinks);
