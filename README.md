# Pierre Emmel, personal website

One scrolling page with a drone that leads the visitor down, plus one page per project.
Built with [Astro](https://astro.build), published on GitHub Pages.

## 1. Open it on your computer (once)

1. Install [Node.js](https://nodejs.org) (LTS version, 22.23.4 or newer) and [Git](https://git-scm.com).
2. Unzip the folder. In VS Code: **File > Open Folder** and choose `pierre-emmel-website`.
3. Open the terminal (**Terminal > New Terminal**) and type:

   ```
   npm install
   npm run dev
   ```

   The site opens in your browser and updates each time you save. To stop it, press `Ctrl + C` in the terminal.

## 2. Change the site

| What | Where |
| --- | --- |
| All the text, projects, links | `src/content.js` |
| The changing sentences | `src/content.js`, under `sentences` |
| Colours | `src/styles/colors.css` |
| Photos and portrait | put the file in `src/images/`, write its name in `src/content.js` |
| Videos | put the file in `public/videos/`, write its name in `src/content.js` |
| CV | put the PDF in `public/`, write its name in `src/content.js` |
| Drone speed, size, view | the first lines of `src/scripts/drone.js` |
| Typing speed | the first lines of `src/scripts/typing.js` |
| Image shown on LinkedIn | `public/og-image.png` (1200 x 630) |

`npm run check-text` lists the texts in [BRACKETS] that you still have to fill in.

## 3. Use Claude in VS Code

1. In the Extensions view, search for **Claude Code** (by Anthropic) and install it. It needs a paid Claude plan or a Claude Console account.
2. Open a file, click the Claude icon at the top right and sign in.
3. Ask in your own words. `CLAUDE.md` already tells Claude how this site works and your colour rules. Examples:
   - "Here are my notes about my robot arm project. Fill in project 1 in content.js."
   - "Add a fourth project with the photo rover.jpg."
   - "Make the drone a bit slower to turn."

## 4. Publish it beside your current site (recommended first)

1. In VS Code, open **Source Control** and click **Publish to GitHub**. Name it `new-site` and choose **public**.
2. On GitHub, open the repository: **Settings > Pages > Source: GitHub Actions**.
3. Open the **Actions** tab. If the first run failed, it is because step 2 was not done yet: open it and click **Re-run all jobs**.
4. The site is at `https://pierre-eml.github.io/new-site/`. This test copy asks Google not to list it.

Afterwards, each time you **commit** and **push** (Sync) in VS Code, the site updates by itself.

## 5. Replace your current site

When you are happy with it:

1. In your `pierre-eml.github.io` repository, create a branch called `old-site` to keep a copy.
2. If the old page has a Google verification code, copy it into `googleVerification` in `src/content.js`.
3. On the `main` branch, delete the old files and put all the files of this folder there, including `.github`, but not `node_modules` or `dist`. Commit and push.
4. In that repository too: **Settings > Pages > Source: GitHub Actions**.

The address becomes `https://pierre-eml.github.io/` by itself. Nothing to change in the code.

## 6. Your own domain, or Infomaniak

- **Own domain with GitHub Pages:** write it in `customDomain` in `src/content.js`, then add it in **Settings > Pages > Custom domain** and follow GitHub's instructions for the domain settings.
- **Hosting at Infomaniak:** write your domain in `customDomain`, run `npm run build`, then upload what is inside the `dist` folder by FTP.

## Keep it light

- Export photos at 2000 pixels wide or less. The site makes the lighter versions.
- Keep videos silent, under 10 seconds and under 3 MB. Put long videos on YouTube and use the project `link`.
