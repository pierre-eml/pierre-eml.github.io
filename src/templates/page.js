import { BLOCKS } from "./blocks/index.js";
import { html } from "./html.js";
import { button } from "./link.js";

function head(meta) {
  return html`<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>${meta.title}</title>
  <meta name="description" content="${meta.description}">
  <link rel="canonical" href="${meta.url}">

  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${meta.author}">
  <meta property="og:title" content="${meta.title}">
  <meta property="og:description" content="${meta.description}">
  <meta property="og:url" content="${meta.url}">
  <meta property="og:image" content="${new URL(meta.image, meta.url)}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${meta.imageAlt}">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="icon" href="images/favicon-96.png" type="image/png" sizes="96x96">
  <link rel="apple-touch-icon" href="images/apple-touch-icon.png">
  <link rel="stylesheet" href="styles.css">
  <script type="module" src="js/main.js"></script>
</head>`;
}

function navbar(sections) {
  const links = sections.filter((section) => section.nav !== false);
  return html`
  <header class="navbar" id="navbar">
    <nav class="navbar-inner" aria-label="Main navigation">
      <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Toggle menu" aria-expanded="false" aria-controls="nav-links">
        <span class="bar"></span>
        <span class="bar"></span>
        <span class="bar"></span>
      </button>

      <ul class="nav-links" id="nav-links">
        <li><a href="#home">Home</a></li>${links.map(({ id, nav, title }) => html`
        <li><a href="#${id}">${nav || title}</a></li>`)}
      </ul>
    </nav>
  </header>`;
}

/* The first role is in the page; client/typing.js then cycles through them */
function hero({ greeting, name, rolePrefix, roles, tagline, buttons = [] }) {
  return html`
    <section id="home" class="hero">
      <div class="blob blob-1" aria-hidden="true"></div>
      <div class="blob blob-2" aria-hidden="true"></div>
      <div class="blob blob-3" aria-hidden="true"></div>

      <div class="hero-content">
        <p class="hero-greeting fade-up">${greeting}</p>
        <h1 class="hero-name fade-up">${name}</h1>
        <p class="hero-role fade-up">${rolePrefix} <span class="typed-text" id="typed-text" data-roles="${JSON.stringify(roles)}">${roles[0]}</span><span class="cursor" aria-hidden="true"></span></p>
        <p class="hero-tagline fade-up">${tagline}</p>
        <div class="hero-buttons fade-up">
          ${buttons.map((item) => button(item, item.label))}
        </div>
      </div>
    </section>`;
}

function section(data) {
  return html`

    <section id="${data.id}" class="section reveal">
      <div class="container">
        <h2 class="section-title">${data.title}</h2>
        <p class="section-subtitle">${data.subtitle}</p>${BLOCKS[data.type].render(data)}
      </div>
    </section>`;
}

export function renderPage({ meta, hero: heroData, sections }) {
  const visible = sections.filter((item) => !item.hidden);
  return html`<!DOCTYPE html>
<html lang="en">
${head(meta)}
<body>
${navbar(visible)}

  <main>${hero(heroData)}${visible.map(section)}
  </main>

  <footer class="footer">
    <p>&copy; <span id="year">${new Date().getFullYear()}</span> ${meta.author}. All rights reserved.</p>
  </footer>

  <a href="#home" id="back-to-top" class="back-to-top" aria-label="Back to top" title="Back to top">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>
  </a>
</body>
</html>
`.toString();
}
