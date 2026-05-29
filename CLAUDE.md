# CLAUDE.md

Guidance for AI coding assistants (Claude Code and similar) working in this
repository. If you're a human, this doubles as a quick orientation.

## What this is

**Gridwork** is a minimal editorial portfolio template built with Astro
(static output) and Tailwind CSS v4. It's content-first: a single page whose
copy is centralized in config, with two content collections for repeatable
items.

- **`PRODUCT.md`** — the strategy layer: who the site is for, what it should
  say, brand personality, anti-references. Read it before changing messaging,
  copy, or page structure.
- **`DESIGN.md`** — the complete visual system: design tokens plus rules for
  color, typography, elevation, and components. Read it before changing
  anything visual (color, type, spacing, components). It is the source of
  truth — if a change doesn't fit the system, stop and ask rather than
  inventing new tokens.
- **`ROADMAP.md`** — what's built and ideas for extending it.

## Content architecture (important)

Content is split into two layers. Keep the boundary clean:

- **Site (singleton):** `src/config/site.ts` exports `SiteConfig` (the type)
  and `siteConfig` (the data). All visible copy, owner identity, SEO, nav
  labels, and the accent color live here. Components read from `siteConfig` and
  must never hardcode copy.
- **Collections (repeatable):** content collections defined in
  `src/content.config.ts` (`projects`, `notes`). Each entry is a Markdown/MDX
  file under `src/content/`.

Before hardcoding copy or SEO in a component, put it in `site.ts`. The
`SiteConfig` shape is what a future CMS would return, so swapping the data
source later shouldn't change any component.

## Working principles

- **Simplicity first.** The smallest change that solves the problem. No
  abstractions for hypothetical cases.
- **Root cause, not workarounds.** Never skip hooks or use `--no-verify`.
- **Minimal impact.** A fix doesn't need a refactor around it.
- **Polish is mandatory.** This is a portfolio template; sloppy details are
  the opposite of the point.

## Stack & commands

**Stack:** Astro (static) + Tailwind v4 (`@theme` in
`src/styles/globals.css`) + MDX content collections. Fonts via `@fontsource`
(Instrument Sans + JetBrains Mono).

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server (`astro dev`). |
| `npm run build` | `astro check && astro build` — the typecheck + build to run before calling work done. |
| `npm run check` | Typecheck only (`astro check`). |
| `npm run preview` | Serve the `dist/` build locally. |

Keep this table in sync with the `scripts` in `package.json`.

## Verify before "done"

1. Run `npm run build`. If it errors, explain and fix before closing out.
2. Summarize what changed from a visitor's point of view, not which files moved.
3. Say how to check it in the browser: which URL, what to look at, on desktop
   and mobile.
