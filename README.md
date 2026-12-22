# pierre-eml.github.io

My portfolio: a static website generated from one content file, with no dependencies.

## Usage

Requires [Node.js](https://nodejs.org) 22 or later. There is nothing to install.

```
npm run dev     # preview on http://localhost:3000, rebuilt on every save
npm test        # check the generator and the content
npm run build   # generate the site in _site/
```

Pushing to `main` tests, builds and publishes the site. If a step fails, the version online does not change.

## Structure

| Path | Role |
|---|---|
| `content.js` | All the text, projects and links: the file to edit |
| `static/` | Images and icons, published as they are |
| `src/templates/` | HTML of the page and of each block type |
| `src/styles/` | One stylesheet per component, merged into `styles.css` |
| `src/client/` | Code sent to the browser: menu, filters, animations |
| `src/build/` | Validation, generation and local preview |
| `tests/` | Automated tests |

## Adding a block type

1. Create `src/templates/blocks/<type>.js` with its `options` and its `render` function.
2. List it in `src/templates/blocks/index.js`.
3. If it needs styles, create `src/styles/<type>.css` and add it to `STYLESHEETS` in `src/build/build.js`.
