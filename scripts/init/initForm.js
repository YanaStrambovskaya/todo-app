import { UI_ACTIONS } from "../core/actions.js";
import { EVENTS } from "../core/eventTypes.js";
import initFormValidate from "../init/initFormValidate.js";
import { resetDropdown } from "../init/initDropdown.js";

export function initForm() {
  const todoForm = document.getElementById("create-task__form");
  if (!todoForm) return;
  todoForm.addEventListener("submit", handlerTodoFormSubmit);
  initFormValidate(todoForm);
}

/* ================= FORM ================= */
function handlerTodoFormSubmit(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const id = Date.now() + "_" + Math.random().toString(16).slice(2);
  const now = new Date();
  const createdAt = now.toISOString();
  const date_formatted = now.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  formData.append("id", id);
  formData.append("createdAt", createdAt);
  formData.append("date_formatted", date_formatted);
  formData.append("completed", false);
  formData.append("active", false);
  const newTask = Object.fromEntries(formData.entries());

  document.dispatchEvent(
    new CustomEvent(EVENTS.UI_ACTION, {
      detail: {
        task: newTask,
        type: UI_ACTIONS.TASK_ADDED,
      },
    })
  );
  const form = e.currentTarget;
  form.reset();
  resetDropdown(form);
}
