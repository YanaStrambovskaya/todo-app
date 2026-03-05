export function initDropdown() {
  document.addEventListener("click", handleDocumentClick);
}

export function resetDropdown(form) {
  const dropdown = form.querySelector(".dropdown");
  if (!dropdown) return;
  const selectedOption = dropdown.querySelector('li[aria-selected="true"]');
  if (!selectedOption) return;
  selectedOption.setAttribute("aria-selected", "false");

  const toggleTextEl = dropdown.querySelector(".dropdown__toggle .btn__text");
  if (!toggleTextEl) return;
  toggleTextEl.textContent = "Select";

  const submitBtn = form.querySelector('button[type="submit"');
  if (!submitBtn) return;
  submitBtn.disabled = true;
}

let currentlyOpenedDropdown = null;

function handleDocumentClick(e) {
  const target = e.target;
  const dropdown = target.closest(".dropdown");

  if (dropdown) {
    handleDropdownInteraction(target, dropdown);
    return;
  }
  handleOutsideDropdownClick();
}
function handleDropdownInteraction(target, dropdown) {
  const elements = getDropdownElements(dropdown);
  if (!elements) return;
  const { toggle, input, toggleTextEl } = elements;

  if (target.closest(".dropdown__toggle")) {
    toggleDropdown(toggle, dropdown);
    return;
  }

  const option = target.closest('li[role="option"]');
  if (option) {
    onOptionClick(option, toggleTextEl, input, toggle, dropdown);
  }
}
function onOptionClick(option, toggleTextEl, input, toggle, dropdown) {
  const value = option.dataset.value;
  toggleTextEl.textContent = value;
  option.setAttribute("aria-selected", true);
  input.value = value;

  input.dispatchEvent(new Event("change", { bubbles: true }));

  toggleDropdown(toggle, dropdown);
}
function handleOutsideDropdownClick() {
  if (!currentlyOpenedDropdown) return; // no opened dropdown.
  const { dropdown, toggle } = currentlyOpenedDropdown;
  toggleDropdown(toggle, dropdown);
}

function getDropdownElements(dropdown) {
  const toggle = dropdown?.querySelector(".dropdown__toggle");
  const input = dropdown?.querySelector('input[name="tag"]');
  const toggleTextEl = toggle?.querySelector(".btn__text");

  if (!toggle || !input || !toggleTextEl) return null;

  return { toggle, input, toggleTextEl };
}
/* ================= STATE ================= */
function toggleDropdown(toggle, dropdown) {
  const isOpen = toggle.getAttribute("aria-expanded") === "true";
  setDropdownState(toggle, dropdown, isOpen);
  updateCurrentlyOpenedDropdown(toggle, dropdown, isOpen);
}
function setDropdownState(toggle, dropdown, isOpen) {
  toggle.setAttribute("aria-expanded", !isOpen);
  dropdown.classList.toggle("open", !isOpen);
}
function updateCurrentlyOpenedDropdown(toggle, dropdown, isOpen) {
  currentlyOpenedDropdown = !isOpen ? { dropdown, toggle } : null;
}
