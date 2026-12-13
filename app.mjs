import { calculateCaffeineTiming, calculateSummary, formatDate, formatNumber, sampleDrinks } from "./lib.mjs";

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

function renderCaffeineTiming(drinks) {
  const timing = calculateCaffeineTiming(drinks);
  document.querySelector("#late-caffeine-total").textContent = `${formatNumber(timing.lateCaffeineMg)} mg`;
  document.querySelector("#late-caffeine-note").textContent = timing.lateDrinkCount === 0
    ? "No caffeinated drinks were logged at or after 2:00 pm."
    : `${timing.lateDrinkCount} of ${timing.caffeinatedDrinkCount} caffeinated drinks were logged at or after 2:00 pm.`;
  document.querySelector("#latest-caffeine-time").textContent = timing.latestTime ?? "None";
}

renderSummary(sampleDrinks);
renderRows(sampleDrinks);
renderCaffeineTiming(sampleDrinks);
