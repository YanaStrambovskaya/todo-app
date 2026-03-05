import { initDropdown } from "./init/initDropdown.js";
import { initForm } from "./init/initForm.js";
import { loadTasks } from "./loadTasks.js";
import { initStateListeners } from "./state/initStateListeners.js";
import { initLocalStorageListeners } from "./storage/initLocalStorageListeners.js";
import { initStateEffectsListeners } from "./state/stateEffects.js";
import { initFiltration } from "./filtration/initFiltration.js";
import { initSearch } from "./filtration/initSearch.js";

function initApp() {
  initStateListeners();
  initLocalStorageListeners();
  initStateEffectsListeners();

  loadTasks();
  initForm();
  initFiltration();
  initSearch();
  initDropdown();
}

document.addEventListener("DOMContentLoaded", initApp);
