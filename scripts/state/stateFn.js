import { EVENTS } from "../core/eventTypes.js";
import { UI_ACTIONS } from "../core/actions.js";
let tasksState = [];
// --------------------------------------------------------
// --------------------------------------------------------
export function updateTasksState({ tasks, type, task, taskId }) {
  if (!Array.isArray(tasks)) {
    console.warn("State must be an array");
    return;
  }
  if (!type) {
    console.warn("State change type is missing");
    return;
  }
  tasksState = tasks;

  document.dispatchEvent(
    new CustomEvent(EVENTS.STATE_CHANGED, {
      detail: {
        tasks: getTasksState(),
        type,
        task,
        taskId,
      },
    })
  );
}
// --------------------------------------------------------
// --------------------------------------------------------
export function addTaskToState(task) {
  if (!task) {
    console.warn("The Task is not provided");
    return;
  }
  updateTasksState({
    tasks: [...tasksState, task],
    type: UI_ACTIONS.TASK_ADDED,
    task,
    taskId: task.id,
  });
}
// --------------------------------------------------------
// --------------------------------------------------------
export function getTasksState() {
  return [...tasksState];
}
// --------------------------------------------------------
// --------------------------------------------------------
export function deleteTaskFromState(targetId) {
  if (targetId == null) {
    //null, undefined
    console.warn("The id is not provided");
    return;
  }

  const targetTask = findTaskById(targetId, tasksState);

  if (!targetTask) {
    console.warn("Task not found", targetId);
    return;
  }
  const newTasksState = tasksState.filter(
    (u) => String(u.id) !== String(targetId)
  );
  updateTasksState({
    tasks: newTasksState,
    type: UI_ACTIONS.TASK_DELETED,
    task: null,
    taskId: targetTask.id,
  });
}
// --------------------------------------------------------
// --------------------------------------------------------
export function editTaskState(targetId) {
  debugger;
}
// --------------------------------------------------------
// --------------------------------------------------------
export function toggleCompletedState(targetId) {
  if (targetId == null) {
    console.warn("Invalid id");
    return;
  }

  const targetTask = findTaskById(targetId, tasksState);

  if (!targetTask) {
    console.warn("Task not found", targetId);
    return;
  }

  const newTasksState = tasksState.map((task) => {
    if (String(task.id) === String(targetId)) {
      const isCompleted = String(task.completed) === "true";

      return { ...task, completed: String(!isCompleted), active: "false" };
    }
    return task;
  });
  const updatedCurentTask = findTaskById(targetId, newTasksState);
  updateTasksState({
    tasks: newTasksState,
    type: UI_ACTIONS.TASK_COMPLETED,
    task: updatedCurentTask,
    taskId: targetTask.id,
  });
}
// --------------------------------------------------------
// --------------------------------------------------------
export function toggleProgressState(targetId) {
  if (targetId == null) {
    console.warn("Invalid id");
    return;
  }

  const targetTask = findTaskById(targetId, tasksState);

  if (!targetTask) {
    console.warn("Task not found", targetId);
    return;
  }

  const newTasksState = tasksState.map((task) => {
    if (String(task.id) === String(targetId)) {
      const isActive = String(task.active) === "true";

      return { ...task, active: String(!isActive), completed: "false" };
    }
    return task;
  });
  const updatedCurentTask = findTaskById(targetId, newTasksState);
  updateTasksState({
    tasks: newTasksState,
    type: UI_ACTIONS.TASK_ACTIVE,
    task: updatedCurentTask,
    taskId: targetTask.id,
  });
}
function findTaskById(targetId, tasks) {
  const targetTask = tasks.find((task) => String(task.id) === String(targetId));
  return targetTask;
}
