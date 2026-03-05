import { get_tasks_localstorage } from "./storage/localStorageFn.js";
import { renderTasksList } from "./render/renderTasksList.js";
import { renderStats } from "./render/renderStats.js";
import { TASKS_LIST_CONTAINER } from "./core/constants.js";
import { initTasksListEvents } from "./init/initTasksListEvents.js";
import { getTasksState, updateTasksState } from "./state/stateFn.js";
import { EVENTS } from "./core/eventTypes.js";

export function loadTasks() {
  updateTasksState({
    tasks: get_tasks_localstorage(),
    type: EVENTS.INIT,
  });

  renderTasksList(getTasksState());
  renderStats();
  initTasksListEvents(TASKS_LIST_CONTAINER);
}
