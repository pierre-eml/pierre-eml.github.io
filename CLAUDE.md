# Personal website of Pierre Emmel

Portfolio of a robotics master's student at EPFL, for recruiters, clients and curious people.
Static Astro site, no framework, published on GitHub Pages.

## Commands
- `npm run dev`: local preview
- `npm run build`: lists missing texts, then builds into `dist/`. Run it after a change to check that nothing broke.
- `npm run check-text`: lists the [BRACKETS] still to fill in

## Where things are
- `src/content.js`: ALL visible text, projects, links and file names. Change text here, not in the pages.
- `src/styles/colors.css`: ALL colours, as CSS variables. Never write a colour value anywhere else in `src/`.
  Exceptions: `theme-color` in `src/layouts/Page.astro` and `public/favicon.svg` must be updated by hand.
- `src/styles/global.css`: layout. Phone layout is below 760px.
- `src/pages/index.astro`: home page. `src/pages/projects/[address].astro`: project pages, generated from `content.js`.
- `src/scripts/drone.js`: the drone. It flies along every `.way` element in page order, so a new block needs one `.way` lane with `data-in="section"`.
- `src/scripts/typing.js`, `src/scripts/videos.js`: changing text, lazy videos.
- `src/link.js`: use `to('path')` for every internal link, because the site may live in a subfolder.

## Rules
Content
- Never invent projects, results, numbers, employers or dates. Ask Pierre, or keep the [BRACKETS].
- Short, plain sentences in the first person. Result or short description first, no "My part" section.
- Every photo needs a real `imageDescription`.

Design (chosen by Pierre)
- Palette Midnight + Signal Yellow. Yellow only for main buttons, active links, status indicators and small graphic details, never as a page background. Text on yellow uses `--color-on-accent`.
- Green only for success or active systems, red only for errors.
- No pure white, pure black, gradients or neon. Never several accents together.
- Font Archivo, wide and heavy for titles. Dark, technical, clean.
- Opening screen: name, title, changing text, short text, large centred "Discover more". The top links and the Work title appear only on scroll.
- Drone: side view on opening and landing, seen from above while scrolling. No cable to the images.

Lightness and access
- Keep it light: no UI framework, no analytics or outside scripts, no new package without asking.
- Photos go through `src/components/Media.astro`. Videos stay lazy, silent and short.
- Respect `prefers-reduced-motion`, visible keyboard focus and text contrast of at least 4.5 to 1.
