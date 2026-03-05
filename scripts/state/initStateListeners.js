import {
  addTaskToState,
  deleteTaskFromState,
  editTaskState,
  toggleCompletedState,
  toggleProgressState,
} from "../state/stateFn.js";
import { EVENTS } from "../core/eventTypes.js";
import { UI_ACTIONS } from "../core/actions.js";

export function initStateListeners() {
  document.addEventListener(EVENTS.UI_ACTION, (e) => {
    const { type, taskId, task } = e.detail || {};

    if (!type) return;

    switch (type) {
      case UI_ACTIONS.TASK_ADDED:
        if (!task) return;
        addTaskToState(task);
        break;
      case UI_ACTIONS.TASK_DELETED:
        if (taskId == null || taskId == undefined) return;
        deleteTaskFromState(taskId);
        break;
      case UI_ACTIONS.TASK_EDITED:
        if (taskId == null || taskId == undefined) return;
        editTaskState(taskId);
        break;
      case UI_ACTIONS.TASK_COMPLETED:
        if (taskId == null || taskId == undefined) return;
        toggleCompletedState(taskId);
        break;
      case UI_ACTIONS.TASK_ACTIVE:
        if (taskId == null || taskId == undefined) return;
        toggleProgressState(taskId);
        break;
      default:
        break;
    }
  });
}
