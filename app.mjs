import {
  calculateGoalStatus,
  calculateSummary,
  formatDate,
  formatNumber,
  normalizeDailyGoal,
  sampleDrinks
} from "./lib.mjs";

const rows = document.querySelector("#drink-rows");
const goalForm = document.querySelector("#goal-form");
const goalInput = document.querySelector("#goal-input");
const goalProgress = document.querySelector("#goal-progress");
const goalStatus = document.querySelector("#goal-status");
const goalStorageKey = "hydration-horizon.daily-goal-ml";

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

function readSavedGoal() {
  try {
    return normalizeDailyGoal(localStorage.getItem(goalStorageKey));
  } catch {
    return normalizeDailyGoal(undefined);
  }
}

function renderGoal(goalMl) {
  const status = calculateGoalStatus(sampleDrinks, goalMl);
  goalInput.value = String(goalMl);
  goalProgress.value = Math.min(status.averagePercent, 100);
  goalProgress.textContent = `${status.averagePercent}%`;
  goalStatus.textContent = `${status.daysMet} of ${status.loggedDays} logged days reached ${formatNumber(goalMl)} ml. The daily average is ${status.averagePercent}% of target.`;
}

goalForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const goalMl = normalizeDailyGoal(goalInput.value);
  try {
    localStorage.setItem(goalStorageKey, String(goalMl));
  } catch {
    // The goal still works for this session when storage is unavailable.
  }
  renderGoal(goalMl);
});

renderSummary(sampleDrinks);
renderRows(sampleDrinks);
renderGoal(readSavedGoal());
