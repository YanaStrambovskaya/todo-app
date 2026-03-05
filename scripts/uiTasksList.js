import { getTasksState } from "./state/stateFn.js";

export function deleteTaskUI(id) {
  const li = document.getElementById(id);
  li.remove();
  const allTasks = getTasksState();

  if (allTasks.length === 0) {
    document.querySelector(
      ".tasks-list"
    ).innerHTML = `<p class="empty-tasks-list-text">No tasks yet</p>`;
    return;
  }
}

export function editTaskUI(id) {
  // const id = btn.dataset.id;
}
export function toggleTaskProgressUI(id) {
  const li = document.getElementById(id);
  const isActive = String(li.dataset.active) === "true";
  li.dataset.active = String(!isActive);
  li.dataset.completed = String(isActive);
}
export function toggleTaskCompleteUI(id) {
  const li = document.getElementById(id);
  const isCompleted = String(li.dataset.completed) === "true";
  li.dataset.completed = String(!isCompleted);
  li.dataset.active = String(isCompleted);

  if (!isCompleted) {
    const checkbox = li.querySelector('input[type="checkbox"]');
    checkbox && (checkbox.checked = false);
  }
}
