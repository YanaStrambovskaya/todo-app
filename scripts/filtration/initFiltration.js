import { renderTasksList } from "../render/renderTasksList.js";
import { getTasksState } from "../state/stateFn.js";
import { getFilteredTasks } from "./helpers.js";

export function initFiltration() {
  const container = document.querySelector(".filters");
  if (!container) return;

  container.addEventListener("click", (e) => {
    const target = e.target;

    if (!target.closest("button[data-action]")) return;
    const button = target.closest("button[data-action]");
    const allButtons = container.querySelectorAll("button[data-action]");

    const isPressed = button.getAttribute("aria-pressed") === "true";

    if (isPressed) return;

    const action = button.dataset.action;
    if (!action) return;

    const state = getTasksState();
    let option = null;

    switch (action) {
      case "all":
        renderTasksList(state);
        updateFilterButtonsUI(allButtons, button);
        return;
      case "active":
        option = {
          key: "active",
          value: "true",
          state,
        };
        break;
      case "completed":
        option = {
          key: "completed",
          value: "true",
          state,
        };
        break;
      case "work":
        option = {
          key: "tag",
          value: "work",
          state,
        };
        break;
      case "study":
        option = {
          key: "tag",
          value: "study",
          state,
        };
        break;
      case "life":
        option = {
          key: "tag",
          value: "life",
          state,
        };
        break;
      default:
        break;
    }
    const filteredTasks = getFilteredTasks(option);
    renderTasksList(filteredTasks);
    updateFilterButtonsUI(allButtons, button);
  });
}

function updateFilterButtonsUI(btns, pressedBtn) {
  btns.forEach((btn) => {
    btn.setAttribute("aria-pressed", "false");
  });
  pressedBtn.setAttribute("aria-pressed", "true");
}
