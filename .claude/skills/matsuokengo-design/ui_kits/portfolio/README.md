# Portfolio UI Kit — matsuokengo.com

A high-fidelity, interactive React recreation of **Kenneth Johannes Fang's** personal portfolio. Built by reading the original source (`kengomatsuo/kengomatsuo`: `index.html`, `style.css`, `script.js`, `locales/`), not from screenshots — so the motion is reproduced, not approximated.

To run it, serve the repo root (`python3 -m http.server`) and open `/.claude/skills/matsuokengo-design/ui_kits/portfolio/`; from `file://` Chrome refuses to load the `.jsx` files. It's a real page: scroll-in choreography, cursor-tracking conic glow borders, 3D card tilt, and a working **EN / 日本 language toggle** (the kit's own; the live site picks its language at load) that deletes and re-types every text that differs; in Japanese the hero alias, its sub-line and the Personal, Client Work and School titles go through a simulated macOS **Live Conversion** IME (romaji → hiragana → kanji), like the live site.

## Files

| File | What it holds |
|---|---|
| `index.html` | Mounts React + Babel, loads the kit. Links `../../colors_and_type.css` and the site's `typing-room.css` at the repo root, and takes `retype` and its IME timing from the site's `locales/retype.js` and `locales/ja.js`. |
| `portfolio.css` | Structural + component CSS, ported from the site's `style.css`. Includes the `.glow-border` conic-gradient edge. |
| `data.js` | All copy (EN + JA), project metadata, IME frame sequences, icon-fallback colors. `window.MK_DATA`. |
| `hooks.jsx` | The signature motion: `useGlowTilt` (rAF glow sweep + 3D tilt, ported from `script.js`), `useAppear` (IntersectionObserver reveal), and the three inline UI icons. |
| `components.jsx` | `Typed` (a text that retypes itself on a language change), `Nav` (+ lang toggle), `Hero`, `GlowButton`, `ProjectCard`, `Section`, `Research`, `Footer`, `BackToTop`. |
| `app.jsx` | Assembles the page; holds `lang` state. |

## Component inventory

- **Nav** — sticky 54px bar (89px with the links in three columns up to 560px wide), MK monogram, muted links (hover → ink), hairline border on scroll, EN/日本 pill toggle (its buttons stacked up to 560px).
- **Hero** — bilingual name + green alias + bio + two glow buttons (GitHub / Email). Retypes on locale change.
- **GlowButton** — pill with the cursor-tracking conic border; text turns green on hover (no tilt).
- **ProjectCard** — the signature card: 24px radius, conic glow border, icon tile (`--surface`) with text fallback, tag (inverts on hover), optional amber "In Progress" badge, one- or two-sentence blurb, arrow links. 3D-tilts to the cursor and lifts on hover. Featured variant spans two columns with a 21:9 image.
- **Section** — titled band (optional `alt` background, optional `slim` grid). Auto-fill `minmax(250px,1fr)` / `minmax(210px,1fr)`.
- **Research** — the IEEE publication block (left-border accent).
- **BackToTop** — circular button that fades in past 300px.

## How the motion is wired

- **Glow + tilt** (`useGlowTilt`) runs one `requestAnimationFrame` lerp loop per element that **stops itself** when motion settles (no idle rAF). It sweeps `--card-light-angle` toward the pointer's X and drives a `perspective(800px)` rotateX/Y. The conic gradient in `.glow-border` reads those CSS vars; `--card-glow` animates 0→1 on first appear for the "power-on" sweep. `@property --card-glow` (in `colors_and_type.css`) makes that transition smooth.
- **Reveal** (`useAppear`) adds `.visible` when a section enters the viewport; CSS eases opacity + translateY over 0.9s on `cubic-bezier(0.16, 1, 0.3, 1)`.
- **IME** (the site's own `retype`) walks `[confirmed, composing]` frames from `data.js`, underlining the composing area and pausing longer on kanji candidates. Every frame is drawn from the time since the press, and an element runs one typing at a time, so a second press of the toggle ends the one that runs and goes on from what it left. At rest a text has exactly its own room; while it retypes, the room (`.typing-room`, from the site's own `typing-room.css`) goes from the size it has at the press to the new text's, in whole pixels. All rooms of a press share one clock, which ends with the first text to finish, so a text that grows and one that shrinks step together. The same clock holds the view by the first text in it, in place of the browser's scroll anchoring, until the reader scrolls or presses a link or button; where the page gets too short for that, the view moves one way. Under `prefers-reduced-motion` the text swaps at once.

## What's intentionally simplified

This is a UI kit, not the production app: the project cards' links are inert (`href="#"`), there's no device-orientation tilt, the Certifications section and its nav item are left out, the cards appear with no stagger, and only EN/JA are wired (the real site also does Korean & Indonesian). The visual + interaction fidelity is the point.
