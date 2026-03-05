import { update_localstorage } from "../storage/localStorageFn.js";
import { EVENTS } from "../core/eventTypes.js";

export function initLocalStorageListeners() {
  document.addEventListener(EVENTS.STATE_CHANGED, (e) => {
    const tasks = e.detail.tasks;
    if (!Array.isArray(tasks)) return;
    update_localstorage(tasks);
  });
}
