import { EVENTS } from "../core/eventTypes.js";
import { UI_ACTIONS } from "../core/actions.js";
import {
  deleteTaskUI,
  editTaskUI,
  toggleTaskProgressUI,
  toggleTaskCompleteUI,
} from "../uiTasksList.js";
import { renderTask } from "../render/renderTask.js";
import { renderStats } from "../render/renderStats.js";

export function initStateEffectsListeners() {
  document.addEventListener(EVENTS.STATE_CHANGED, (e) => {
    const { type, taskId, task } = e.detail || {};

    if (!type) return;

    switch (type) {
      case UI_ACTIONS.TASK_ADDED:
        if (!task) return;
        renderTask(task);
        renderStats();
        break;
      case UI_ACTIONS.TASK_DELETED:
        if (taskId == null) return;
        deleteTaskUI(taskId);
        renderStats();
        break;
      case UI_ACTIONS.TASK_EDITED:
        if (taskId == null) return;
        editTaskUI(taskId);
        renderStats();
        break;
      case UI_ACTIONS.TASK_COMPLETED:
        if (taskId == null) return;
        toggleTaskCompleteUI(taskId);
        renderStats();
        break;
      case UI_ACTIONS.TASK_ACTIVE:
        if (taskId == null) return;
        toggleTaskProgressUI(taskId);
        renderStats();
        break;
      default:
        break;
    }
  });
}
