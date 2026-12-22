/* Types and erases each role in turn at the top of the page */

const TYPING_DELAY = 90; // milliseconds per letter
const ERASING_DELAY = 50;
const PAUSE_TYPED = 1600;
const PAUSE_ERASED = 400;

const wait = (delay) => new Promise((resolve) => setTimeout(resolve, delay));

export async function initTyping() {
  const target = document.getElementById("typed-text");
  const roles = JSON.parse(target.dataset.roles);
  if (roles.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // The first role is already displayed
  for (let i = 0; ; i = (i + 1) % roles.length) {
    const role = roles[i];
    for (let length = target.textContent.length + 1; length <= role.length; length++) {
      target.textContent = role.slice(0, length);
      await wait(TYPING_DELAY);
    }
    await wait(PAUSE_TYPED);
    for (let length = role.length - 1; length >= 0; length--) {
      target.textContent = role.slice(0, length);
      await wait(ERASING_DELAY);
    }
    await wait(PAUSE_ERASED);
  }
}
