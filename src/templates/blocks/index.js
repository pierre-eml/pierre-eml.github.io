/* Every block type usable in content.js.

   A block has:
     options  the options it accepts in content.js (see build/schema.js)
     render   a function turning them into HTML

   To add one: create a file next to this one, then list it here. */

import { chips } from "./chips.js";
import { links } from "./links.js";
import { projects } from "./projects.js";
import { text } from "./text.js";
import { timeline } from "./timeline.js";

export const BLOCKS = { chips, links, projects, text, timeline };
