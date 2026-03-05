import { TASK_ACTIONS } from "../core/actions.js";

export default function createTaskHTML(itemData) {
  if (!itemData) return;
  const title = itemData.title || "";
  const createdAt = itemData.createdAt || "";
  const id = itemData.id || "";
  const tag = itemData.tag || "";
  const isCompleted = itemData.completed === "true";
  const isActive = itemData.active === "true";

  const local_date = new Date(createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const li = document.createElement("li");
  li.classList.add("tasks__item");
  li.id = id;
  li.dataset.completed = isCompleted;
  li.dataset.active = isActive;
  li.innerHTML = `
    <div>
        <input 
            id="task-${id}-active"
            data-id="${id}" 
            data-action="${TASK_ACTIONS.ACTIVE}"
            class="tasks__item--check task-action" 
            name="in_progress" 
            ${isActive ? "checked" : ""} 
            type="checkbox"
        />
        <label for="task-${id}-active" class="sr-only">Mark ${title} as in Progress</label>
    </div>
    <div>
        <div class="tasks__item--text">
            <span class="grid-text">${title}</span>
        </div>
        <div class="flex gap-10">
            <div class="tasks__item--tag">
                <span class="grid-text">${tag}</span>
            </div>
            <time class="tasks__item--date" datetime="${createdAt}">
                <span class="grid-text">${local_date}</span>
            </time>
        </div>
    </div>
    <div class="tasks__item--action" role="group" aria-label="Task actions">
        <button data-action="${TASK_ACTIONS.COMPLETE}" 
            data-id="${id}" 
            type="button" 
            class="icon-btn task-action" 
            aria-label="Complete task: ${title}"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
        </button>
        <button data-action="${TASK_ACTIONS.DELETE}" 
            data-id="${id}" 
            type="button" 
            class="icon-btn task-action" 
            aria-label="Delete task: ${title}"
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2-icon lucide-trash-2"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
        </button>
    </div>
    `;

  return li;
}
