import { getTasksState } from "../state/stateFn.js";

export function getFilteredTasks({
  key = "",
  value = "",
  state = getTasksState(),
} = {}) {
  if (!key || value == undefined || value == null) return;

  let tasks = null;

  if (key === "title") {
    tasks = filterByText(value, state);
  } else {
    tasks = filterDefault({ key, value, state });
  }

  return tasks;
}

function filterByText(text, state) {
  const query = text.trim().toLowerCase();
  if (!query) return state;

  return state.filter((task) =>
    String(task["title"] ?? "")
      .toLowerCase()
      .includes(query)
  );
}
function filterDefault({ key = "", value = "", state = getTasksState() } = {}) {
  if (!key || value == undefined || value == null) return;

  const tasks = state.filter(
    (task) =>
      String(task[key] ?? "").toLowerCase() === String(value).toLowerCase()
  );
  return tasks;
}
