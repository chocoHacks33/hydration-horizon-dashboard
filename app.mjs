import { calculateHydrationStreak, calculateSummary, formatDate, formatNumber, sampleDrinks } from "./lib.mjs";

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

function renderStreak(drinks) {
  const streak = calculateHydrationStreak(drinks);
  const currentLabel = `${streak.currentStreak} ${streak.currentStreak === 1 ? "day" : "days"}`;
  const longestLabel = `${streak.longestStreak} ${streak.longestStreak === 1 ? "day" : "days"}`;
  document.querySelector("#current-streak").textContent = currentLabel;
  document.querySelector("#longest-streak").textContent = longestLabel;
  document.querySelector("#streak-status").textContent = `Current hydration streak: ${currentLabel}. Longest hydration streak: ${longestLabel}.`;
}

renderSummary(sampleDrinks);
renderRows(sampleDrinks);
renderStreak(sampleDrinks);
