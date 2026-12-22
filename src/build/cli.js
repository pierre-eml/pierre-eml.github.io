/* npm run build */

import content from "../../content.js";
import { build, ContentError } from "./build.js";
import { OUTPUT } from "./paths.js";

try {
  build(content, OUTPUT);
  console.log("Site generated in _site/");
} catch (error) {
  console.error(error instanceof ContentError ? error.message : error);
  process.exitCode = 1;
}
