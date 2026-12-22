/* Behaviours only: all the content is already in the page */

import { initFilters } from "./filters.js";
import { initNavigation } from "./navigation.js";
import { initReveal } from "./reveal.js";
import { initTyping } from "./typing.js";

document.getElementById("year").textContent = new Date().getFullYear();

initNavigation();
initFilters();
initTyping();
initReveal();
