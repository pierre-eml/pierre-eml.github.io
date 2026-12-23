/* The drone that flies down the page.
   It is drawn from 3D points, so it can be seen from the side or from above. */
const SIDE_VIEW = 12;       // degrees: the view on the opening screen and when landed
const TOP_VIEW = 90;        // degrees: the view while scrolling
const SIZE = 0.84;          // size on computers
const SIZE_PHONE = 0.44;
const PROPELLER_SPEED = 0.021;
const HOVER = 6;            // how much it moves up and down, in pixels

const home = document.querySelector('.home');
const find = (name) => home.querySelector(name);
const track = find('.track'), trail = find('.trail'), drone = find('.drone');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const links = [...home.querySelectorAll('[data-section]')];
const blocks = [...home.querySelectorAll('.way')];

let ways = [], length = 0, current = null, goal = 0, changed = true, frame = 0, last = 0, lastX = null;
let tilt = 0, yaw = 0, view = 0, above = 0, power = 1, spin = 0, active = -2;
const phone = () => innerWidth < 760;
const size = () => (phone() ? SIZE_PHONE : SIZE);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

// Follows the free lanes of the page, so it adapts to any number of projects
function buildPath() {
  const o = home.getBoundingClientRect();
  ways = blocks.map((el) => {
    const b = el.getBoundingClientRect();
    return { x: b.left - o.left + b.width / 2, top: b.top - o.top, bottom: b.bottom - o.top - (el.dataset.dock !== undefined ? 34 * size() : 0) };
  });
  let d = '';
  ways.forEach((w, i) => {
    if (!i) d = `M ${w.x} ${w.top}`;
    else {
      const p = ways[i - 1], m = (w.top - p.bottom) * 0.6;
      d += ` C ${p.x} ${p.bottom + m} ${w.x} ${w.top - m} ${w.x} ${w.top}`;
    }
    d += ` L ${w.x} ${w.bottom}`;
  });
  track.setAttribute('d', d);
  trail.setAttribute('d', d);
  length = trail.getTotalLength();
  wake();
}

function findGoal() {
  const o = home.getBoundingClientRect(), vh = innerHeight;
  const progress = clamp(-o.top / Math.max(1, o.height - vh), 0, 1);
  const y = -o.top + vh * (0.36 + 0.49 * progress);
  above = clamp(-o.top / (vh * 0.4), 0, 1);
  home.classList.toggle('scrolled', -o.top > 40);
  let lo = 0, hi = length;
  for (let i = 0; i < 18; i++) {
    const m = (lo + hi) / 2;
    if (trail.getPointAtLength(m).y < y) lo = m; else hi = m;
  }
  return hi > length - 1 ? length : lo < 1 ? 0 : lo;
}

const parts = {};
for (const name of ['arm', 'disc', 'hub', 'blade', 'body', 'top', 'lens', 'legs'])
  parts[name] = [...drone.querySelectorAll('.' + name)].map((el) => ({ el, x: +el.dataset.x || 0, y: +el.dataset.y || 0 }));
const set = (el, values) => { for (const n in values) el.setAttribute(n, values[n]); };

function draw(degrees) {
  const s = Math.sin(degrees * Math.PI / 180), c = Math.cos(degrees * Math.PI / 180), at = (y, z) => y * s - z * c;
  parts.arm.forEach(({ el, x, y }) => set(el, { x1: x * 0.2, y1: at(y * 0.3, 0), x2: x, y2: at(y, 9) }));
  parts.disc.forEach(({ el, x, y }) => set(el, { cx: x, cy: at(y, 15), rx: 25, ry: 25 * s }));
  parts.hub.forEach(({ el, x, y }) => set(el, { cx: x, cy: at(y, 15) }));
  parts.blade.forEach(({ el, x, y }, i) => {
    const t = (i % 2 ? -1 : 1) * spin + i, bx = Math.cos(t) * 24, by = Math.sin(t) * 24;
    set(el, { x1: x - bx, y1: at(y - by, 15), x2: x + bx, y2: at(y + by, 15) });
  });
  const h = 60 * s + 22 * c;
  parts.body.forEach(({ el }) => set(el, { x: -21, y: -h / 2, width: 42, height: h, rx: 13 }));
  parts.top.forEach(({ el }) => set(el, { x: -9, y: at(-14, 11), width: 18, height: 20 * s, opacity: 0.75 * s }));
  parts.lens.forEach(({ el }) => set(el, { cx: 0, cy: at(27, -5) }));
  const leg = (x) => `M ${x * 0.6} ${at(0, -8)} L ${x} ${at(0, -36)} M ${x} ${at(-20, -36)} L ${x} ${at(20, -36)} M ${x - 8 * c} ${at(0, -36)} L ${x + 8 * c} ${at(0, -36)}`;
  parts.legs.forEach(({ el }) => set(el, { d: leg(-25) + leg(25), opacity: 1 - s * 0.6 }));
}

function light(y) {
  const now = ways.findIndex((w) => y >= w.top - 60 && y <= w.bottom + 20);
  if (now === active) return;
  active = now;
  blocks.forEach((el, i) => el.parentElement.classList.toggle('lit', i === now));
  const section = now < 0 ? '' : blocks[now].dataset.in;
  links.forEach((a) => a.classList.toggle('active', a.dataset.section === section));
}

function step(now) {
  frame = 0;
  if (!length) return;
  // Hovering without scrolling: draw at half speed to save battery
  if (!changed && current === goal && now - last < 30) return next();
  const still = reduced.matches, dt = Math.min(50, now - last);
  last = now;
  if (changed) { changed = false; goal = findGoal(); }
  if (current === null || still) current = goal;
  current += (goal - current) * (1 - Math.exp(-dt / 95));
  if (Math.abs(goal - current) < 0.4) current = goal;

  const l = clamp(current, 0, length), p = trail.getPointAtLength(l), k = size();
  trail.setAttribute('stroke-dasharray', `${l} ${length + 10}`);
  const landed = l > length - 1;
  power += ((landed ? 0 : 1) - power) * (still ? 1 : 0.05);
  spin += dt * PROPELLER_SPEED * power;
  const dx = lastX === null ? 0 : p.x - lastX;
  lastX = p.x;
  tilt += (clamp(dx * 3, -18, 18) - tilt) * 0.1;
  const live = still ? 0 : power;
  const x = p.x + Math.sin(now / 830) * 4 * live * k, y = p.y + Math.sin(now / 520) * HOVER * live * k;

  const ahead = trail.getPointAtLength(Math.min(length, l + 6)), back = trail.getPointAtLength(Math.max(0, l - 6));
  const t = Math.min(above, clamp((length - l) / 170, 0, 1)), wanted = t * t * (3 - 2 * t);
  view += (wanted - view) * (still ? 1 : 0.14);
  yaw += (Math.atan2(back.x - ahead.x, ahead.y - back.y) * 180 / Math.PI - yaw) * (still ? 1 : 0.15);
  const angle = yaw * view + (still ? 0 : (tilt + Math.sin(now / 830) * 2.5 * live) * (1 - view));
  const bigger = 1 + (phone() ? 0.5 : 0.8) * (1 - Math.min(1, l / 260)) * (1 - view);
  drone.setAttribute('transform', `translate(${x} ${y}) rotate(${angle}) scale(${k * bigger})`);
  draw(SIDE_VIEW + (TOP_VIEW - SIDE_VIEW) * view);
  light(p.y);
  if (!still && !(landed && power < 0.004)) next();
}

function next() { if (!frame) frame = requestAnimationFrame(step); }
function wake() { changed = true; next(); }

addEventListener('scroll', wake, { passive: true });
addEventListener('resize', buildPath);
reduced.addEventListener('change', wake);
new ResizeObserver(buildPath).observe(home);
buildPath();
