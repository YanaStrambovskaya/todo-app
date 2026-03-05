export function scrollToTask(taskId, offset = 100) {
  if (taskId == null) return;
  const element = document.getElementById(`${taskId}`);
  const rect = element.getBoundingClientRect();
  const absoluteTop = rect.top + window.pageYOffset;

  window.scrollTo({
    top: absoluteTop - offset,
    behavior: "smooth",
  });
}
