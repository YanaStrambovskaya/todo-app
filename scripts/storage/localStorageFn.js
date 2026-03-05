import { STORAGE_KEYS } from "../core/constants.js";

export function get_tasks_localstorage() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.TASKS)) || [];
  } catch (err) {
    console.warn("Failed to parse tasks from localStorage", err);
    return [];
  }
}

export function update_localstorage(tasks) {
  localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
}
