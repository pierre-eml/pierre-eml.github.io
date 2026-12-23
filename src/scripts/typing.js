/* The changing text. The sentences are in src/content.js */
const TYPE_MS = 55;     // time per letter when typing
const ERASE_MS = 28;    // time per letter when erasing
const PAUSE_MS = 1900;  // time a full sentence stays on screen

const el = document.querySelector('[data-sentences]');
const list = JSON.parse(el.dataset.sentences);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

function run(i, n, typing) {
  const next = (i + 1) % list.length, a = list[i], b = list[next];
  let wait = PAUSE_MS;
  if (document.hidden || el.getBoundingClientRect().bottom < 0) wait = 1000; // not visible: rest
  else if (reduced.matches) { el.textContent = a; wait = PAUSE_MS * 2; i = next; n = b.length; }
  else {
    el.textContent = a.slice(0, n);
    let same = 0;
    while (same < b.length && a[same] === b[same]) same++;
    if (typing && n < a.length) { n++; wait = TYPE_MS; }
    else if (typing) typing = false;
    else if (n > same) { n--; wait = ERASE_MS; }
    else { i = next; typing = true; n = same + 1; wait = TYPE_MS; }
  }
  setTimeout(run, wait, i, n, typing);
}
if (list.length > 1) run(0, list[0].length, false);
