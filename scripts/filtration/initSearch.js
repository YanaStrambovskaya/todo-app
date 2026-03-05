import { getFilteredTasks } from "../filtration/helpers.js";
import { getTasksState } from "../state/stateFn.js";
import { renderTasksList } from "../render/renderTasksList.js";

export function initSearch() {
  const searchInput = document.querySelector(".filters__form").elements.search;

  if (!searchInput) return;

  searchInput.addEventListener("input", (e) => {
    e.preventDefault();

    const value = e.currentTarget.value;

    const filteredTasks = getFilteredTasks({
      key: "title",
      value,
      state: getTasksState(),
    });

    if (!filteredTasks) return;

    renderTasksList(filteredTasks, "No tasks found");
  });
}
