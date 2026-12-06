# kengomatsuo

Static personal portfolio site (matsuokengo.com): plain `index.html`, `style.css` and `script.js`, no framework and no build step in development (`python3 -m http.server`).

- Deploy with `bash deploy.sh`: it minifies and inlines the CSS and JS, converts images, runs `build-fonts.sh` and force-pushes the result to `origin/gh-pages`. That branch is owned by the script, so nothing is pushed to it directly.
- A new per-project folder is added to the `cp -r` list in `deploy.sh`, or it does not ship.
- `fonts/` holds subset woff2 files made by `build-fonts.sh` from the `.ttf` sources in `.claude/skills/matsuokengo-design/fonts/`. The Japanese and Korean subsets hold only the glyphs the matching `locales/*.js` use, so after editing JP or KR text re-run `bash build-fonts.sh`, or the new characters do not show locally. A local run also regenerates `favicon.svg`.
- Japanese strings with IME frame sequences simulate macOS Live Conversion keystroke by keystroke; `locales/IME_GUIDE.md` has the frame format, the timing constants and how to add a string.
