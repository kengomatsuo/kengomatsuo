---
name: matsuokengo-design
description: The brand of matsuokengo.com (Kenneth Johannes Fang, "Mango") with its voice, colors, type, fonts, glow cards, motion and a portfolio UI kit. Use when designing or building anything in this brand, production or mock.
user-invocable: true
---

## What's here

- `README.md` — full brand context: voice, visual foundations, iconography, print artifacts, manifest.
- `colors_and_type.css` — color tokens (light + dark) and semantic type styles. Import first.
- `fonts/` — the self-hosted brand fonts (Plus Jakarta Sans variable + IBM Plex Sans JP / KR). `colors_and_type.css` `@font-face`s these; ship the folder with the skill so type works offline.
- `assets/` — the MK favicon (`favicon.svg`). The brand mark, nothing else.
- `preview/` — design-system specimen cards (color, type, components, motion).
- `ui_kits/portfolio/` — one worked example of the grammar: an interactive React recreation of matsuokengo.com (Nav, Hero, glow ProjectCard, Section, Research, Footer) showing the signature glow-border + 3D-tilt + IME-retype motion. A reference build, not the spec.

## The brand in one line

Monochrome canvas, one green accent (`#008760` / `#00a068` dark), **Plus Jakarta Sans** Latin type paired with **IBM Plex Sans JP / KR** for Japanese & Korean (one `font-family` chain, resolved per character), 24px-rounded cards with cursor-tracking conic glow borders, and subtle physically-plausible motion everywhere. Minimal on the surface, *not-so-minimal* in the details. First-class dark mode. No emoji.
