import createTaskHTML from "./create_task_HTML.js";
import { TASKS_LIST_CONTAINER } from "../core/constants.js";

export function renderTasksList(items = [], noResultText = "No tasks yet") {
  if (!Array.isArray(items)) return;

  const container = TASKS_LIST_CONTAINER;
  if (!container) return;
  container.innerHTML = "";

  if (items.length === 0) {
    container.innerHTML = `<p class="empty-tasks-list-text">${noResultText}</p>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  items.forEach((item) => {
    const taskEl = createTaskHTML(item);
    fragment.append(taskEl);
  });

  container.append(fragment);
}
