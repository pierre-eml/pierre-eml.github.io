/* Videos load only when they are about to be seen, and pause when they are not. */
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const watch = new IntersectionObserver((entries) => {
  for (const { target: v, isIntersecting } of entries) {
    if (!isIntersecting) { v.pause(); continue; }
    if (!v.src) v.src = v.dataset.src;
    if (reduced.matches) v.controls = true;
    else v.play().catch(() => { v.controls = true; });
  }
}, { rootMargin: '150px' });
document.querySelectorAll('video[data-src]').forEach((v) => watch.observe(v));
