import { TASK_ACTIONS, UI_ACTIONS } from "../core/actions.js";
import { EVENTS } from "../core/eventTypes.js";

export function initTasksListEvents(containerEl) {
  if (!containerEl) return;

  containerEl.addEventListener("click", (e) => {
    const target = e.target;
    const btn = target.closest(".task-action");
    if (!btn) return;

    const action = btn.dataset.action;
    if (!action) return;

    const taskId = btn.dataset.id;
    if (!taskId) return;

    switch (action) {
      case TASK_ACTIONS.DELETE:
        containerEl.dispatchEvent(
          new CustomEvent(EVENTS.UI_ACTION, {
            detail: {
              taskId,
              type: UI_ACTIONS.TASK_DELETED,
            },
            bubbles: true,
            cancelable: true,
          })
        );
        break;
      case TASK_ACTIONS.EDIT:
        containerEl.dispatchEvent(
          new CustomEvent(EVENTS.UI_ACTION, {
            detail: {
              taskId,
              type: UI_ACTIONS.TASK_EDITED,
            },
            bubbles: true,
            cancelable: true,
          })
        );

        break;
      case TASK_ACTIONS.ACTIVE:
        containerEl.dispatchEvent(
          new CustomEvent(EVENTS.UI_ACTION, {
            detail: {
              taskId,
              type: UI_ACTIONS.TASK_ACTIVE,
            },
            bubbles: true,
            cancelable: true,
          })
        );
        break;
      case TASK_ACTIONS.COMPLETE:
        containerEl.dispatchEvent(
          new CustomEvent(EVENTS.UI_ACTION, {
            detail: {
              taskId,
              type: UI_ACTIONS.TASK_COMPLETED,
            },
            bubbles: true,
            cancelable: true,
          })
        );
        break;
      default:
        break;
    }
  });
}
