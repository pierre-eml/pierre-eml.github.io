/* npm run dev: local preview, regenerated each time a file is saved */

import { spawnSync } from "node:child_process";
import { watch } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { CONTENT, OUTPUT, SOURCE, STATIC } from "./paths.js";

const PORT = Number(process.env.PORT) || 3000;
const TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webp": "image/webp",
  ".xml": "application/xml",
};

/* A separate process, so that each build reads the latest files */
function rebuild() {
  spawnSync(process.execPath, [fileURLToPath(new URL("cli.js", import.meta.url))], { stdio: "inherit" });
}

let timer;
function scheduleRebuild() {
  clearTimeout(timer);
  timer = setTimeout(rebuild, 100); // editors often write a file several times
}

const server = createServer(async (request, response) => {
  try {
    const path = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    let file = join(OUTPUT, path);
    if (!file.startsWith(OUTPUT + sep)) throw new Error("Outside the site");
    if (path.endsWith("/")) file = join(file, "index.html");
    const body = await readFile(file);
    response.writeHead(200, { "Content-Type": TYPES[extname(file).toLowerCase()] ?? "application/octet-stream", "Cache-Control": "no-store" });
    response.end(body);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain" });
    response.end("Not found");
  }
});

server.on("error", (error) => {
  console.error(error.code === "EADDRINUSE" ? `Port ${PORT} is already in use: is the preview already running?` : error);
  process.exit(1);
});

rebuild();
for (const path of [CONTENT, SOURCE, STATIC]) watch(path, { recursive: path !== CONTENT }, scheduleRebuild);
server.listen(PORT, "127.0.0.1", () => {
  console.log(`Preview: http://localhost:${PORT} (reload the page after a change, Ctrl+C to stop)`);
});
