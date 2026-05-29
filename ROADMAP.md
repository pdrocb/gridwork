# Roadmap

What ships with the template, and ideas for extending it. Complements
`PRODUCT.md` (strategy) and `DESIGN.md` (visual system).

## What's included

- **One-page home** (`src/pages/index.astro`): hero, about, track record
  (stats), work (project grid), get in touch, footer.
- **Two content collections** (`src/content.config.ts`): `projects` and
  `notes`, each schema-validated.
- **Centralized content** in `src/config/site.ts` — the single file you edit
  to make the site yours.
- **SEO + sitemap** wired in `Layout.astro` and `@astrojs/sitemap`, with
  per-page `title` / `description` / `ogImage` overrides.
- **Accessible, motion-safe** chrome: visible focus, `prefers-reduced-motion`
  support, semantic structure.

## Ideas for extending

These are optional directions, not a committed plan — take what fits.

### Project detail pages (case studies)

Give each project its own page documenting process, decisions, and outcomes.
Today each card links to an external `url`; an internal route
(`src/pages/projects/[slug].astro`) would render the MDX body as a case study.

### A blog or notes archive

The `notes` collection and its components (`Notes.astro`, `NoteRow`,
`TagPill`) ship as a worked example but are **not wired into the homepage**.
To turn it on, render `Notes.astro` in `index.astro` and add a `/notes` listing
plus a `/notes/[slug]` article route.

### Custom project thumbnails

Cards currently show a neutral hatched placeholder. Swap in an image or a
custom SVG illustration per project inside
`src/components/cards/ProjectCard.astro` — the `.project-card-link` /
`.project-card-thumb` hover styles in `globals.css` are already set up for a
linked thumbnail.

### Internationalization

The layout is English-first (`lang="en"`) but structured to add a second
language: copy already lives in one config file, so a locale switch is mostly
a matter of duplicating `siteConfig` per locale and wiring a route prefix.
