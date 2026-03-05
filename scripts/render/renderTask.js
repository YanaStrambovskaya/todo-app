import createTaskHTML from "./create_task_HTML.js";
import { TASKS_LIST_CONTAINER } from "../core/constants.js";
import { scrollToTask } from "../uiScroll.js";

export function renderTask(task) {
  if (!task) return;

  const container = TASKS_LIST_CONTAINER;
  if (!container) return;
  const p = container.querySelector(".empty-tasks-list-text");
  if (p) p.classList.add("hidden");

  const li = createTaskHTML(task);
  container.append(li);
  scrollToTask(task.id);
}
