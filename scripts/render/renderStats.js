import { STATS_CONTAINER } from "../core/constants.js";
import { getTasksState } from "../state/stateFn.js";

export function renderStats() {
  const items = getTasksState() || [];
  if (!items.length) return;

  const container = STATS_CONTAINER;
  if (!container) return;

  const stats = items.reduce((acc, u) => {
    const active = String(u.active) === "true";
    const completed = String(u.completed) === "true";

    acc["total"] = (acc["total"] || 0) + 1;
    acc["completed"] = completed
      ? (acc["completed"] || 0) + 1
      : (acc["completed"] || 0) + 0;
    acc["active"] = active
      ? (acc["active"] || 0) + 1
      : (acc["active"] || 0) + 0;
    return acc;
  }, {});
  stats.completedPercentage = Math.round((stats.completed / stats.total) * 100);

  const totalInnerEl = container.querySelector(
    ".statistics__total .statistics__item-inner"
  );
  const completedInnerEl = container.querySelector(
    ".statistics__completed .statistics__item-inner"
  );
  const activeInnerEl = container.querySelector(
    ".statistics__active .statistics__item-inner"
  );
  const completedPercentageInnerEl = container.querySelector(
    ".statistics__completed-percentage .statistics__item-inner"
  );

  totalInnerEl && (totalInnerEl.textContent = stats.total);
  completedInnerEl && (completedInnerEl.textContent = stats.completed);
  activeInnerEl && (activeInnerEl.textContent = stats.active);
  completedPercentageInnerEl &&
    (completedPercentageInnerEl.textContent = stats.completedPercentage);
}
