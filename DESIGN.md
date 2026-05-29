---
name: Gridwork
description: A minimal editorial portfolio system. White that reigns, ink that speaks, one accent that calls, a live-state green, and room to breathe.
colors:
  paper: "#FFFFFF"
  paper-2: "#FAFAF9"
  paper-3: "#F3F2EF"
  ink: "#141413"
  ink-2: "#3F3D3A"
  ink-3: "#84827D"
  ink-4: "#B5B3AE"
  rule: "rgba(20, 20, 19, 0.10)"
  rule-strong: "#141413"
  handson: "#E5FF60"
  focus: "#4DD86F"
  danger: "#C8312E"
  tag-leadership-bg: "#EEF3FF"
  tag-leadership-text: "#1F3A8A"
  tag-ai-bg: "#FDE9E9"
  tag-ai-text: "#8A1F1F"
  tag-metrics-bg: "#E8F6EC"
  tag-metrics-text: "#1F5B3A"
  tag-case-bg: "#FEF6DC"
  tag-case-text: "#7A5B00"
  tag-craft-bg: "#E8F6EC"
  tag-craft-text: "#1F5B3A"
  tag-career-bg: "#FEF6DC"
  tag-career-text: "#7A5B00"
  critter-green: "#4DD86F"
  critter-blue: "#7C9CFF"
  critter-pink: "#F2A5C4"
  critter-orange: "#F59F3A"
  critter-yellow: "#E5FF60"
typography:
  display:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "clamp(3.5rem, 9vw, 8rem)"
    fontWeight: 500
    lineHeight: 0.95
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.005em"
  lead:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-0.005em"
  body:
    fontFamily: "Instrument Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "normal"
  meta:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.04em"
  label:
    fontFamily: "JetBrains Mono, SF Mono, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.08em"
rounded:
  none: "0"
  pill: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "24px"
  "6": "32px"
  "7": "48px"
  "8": "64px"
components:
  button-primary:
    backgroundColor: "{colors.handson}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.handson}"
  button-ghost:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  button-ghost-hover:
    backgroundColor: "{colors.paper-2}"
  button-ink:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "10px 16px"
  tag-pill:
    backgroundColor: "{colors.tag-leadership-bg}"
    textColor: "{colors.tag-leadership-text}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "4px 10px"
  status-dot-live:
    backgroundColor: "{colors.focus}"
    size: "8px"
    rounded: "{rounded.pill}"
  status-dot-beta:
    backgroundColor: "{colors.handson}"
    size: "8px"
    rounded: "{rounded.pill}"
  card-project:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0"
  card-note-row:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 0"
  card-note-row-hover:
    backgroundColor: "{colors.paper-2}"
  input-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "10px 12px"
  input-text-focus:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
---

# Design System: Gridwork

## 1. Overview

**Creative North Star: "The Quiet Catalog"**

A well-edited catalog, not a landing page. The page exists to list work, show
judgment, and allow contact, nothing more. Each piece is a typographic specimen
under neutral light: a mono uppercase label on the left, content on the right,
a horizontal hairline between sections. White is not emptiness, it's curated air.

**Visual language: warm editorial minimalism.** Not brutalism (nothing raw or
heavy), not cold Swiss (there's warmth and personality). It's minimalism where
typography and white space do the work, held up by a **Swiss typographic
structure** (mono uppercase, hairlines, asymmetric columns, tabular figures)
and finished with one gesture of character: the **accent highlight in the hero**
(bold but used with intent). "Technical" and "honest" are the voice.

**Airy and selective, not dense.** Sections breathe with generous padding;
there are few things on screen and each earns its place. The page shows data
when it matters (the stat figures in tabular rows), but the default is space,
not compaction. Restraint as a signal of judgment: less, but impeccable.

The accent color (Handson) **lives mainly in the hero**, its natural home, and
may appear elsewhere (links, hover, emphasis, CTAs) when it marks real action
or emphasis. It is not rationed to "once per view," but it is never decoration.
The green (Focus) is state, not ornament: it marks live. Everything else is ink
on paper, with two licensed zones of color: the tonal pills on note tags and
the optional per-project illustrations.

The system explicitly rejects: saturated dark-mode dev/PM portfolios with
emojis, the giant-hero-metric-plus-three-SaaS-cards layout, over-design with
WebGL or custom cursors, purple gradients, and any bright palette without
purpose. *"Contrast lives in the typeface break, not in saturated pixels."*

**Key Characteristics:**
- Paper dominates the surface; Ink carries the information; Handson accents the
  action; Focus marks what's live. The proportion is a guide, not a straitjacket.
- Column asymmetry: narrow column = mono uppercase label, wide column = content.
  Nothing centered by reflex.
- Borders at 0px. Pills (tags) and status dots are the only exception.
- Hairlines and rules, not shadows or elevated cards.
- Typography as contrast: scale (giant display vs body) and cut (sans vs mono
  UPPERCASE), not neon.
- Optional geometric illustration on projects, over a neutral canvas. It's the
  one place color is free.

## 2. Colors

An achromatic palette dominated by warm white and black, with two functional
accents (action yellow, life green), a tonal pill layer for note tags, and a
free-color zone in optional project illustrations. Everything else is outside
the system by default.

### Primary
- **Handson · Neon Yellow** (`#E5FF60`): the call. Hero highlight (a solid
  block under the key word), primary CTA, link emphasis and hover, Beta status
  dot. It predominates in the hero and is used where it marks action or
  emphasis; any purely decorative use is forbidden. This is the accent a user
  is most likely to want to change — set it via `theme.accent` in `site.ts`.

### Secondary
- **Focus · Life Green** (`#4DD86F`): live state. Status dot on active projects
  and published notes, with a breathing halo. Never as decoration or a general
  accent. If it doesn't communicate "this is alive," it doesn't belong.

### Tertiary — Tag Palette (note tags only)
Soft, low-saturation tints with same-hue text at high density for AA contrast.
They live exclusively as pills in the tag column of the notes list. Never as a
block background or page accent. Some families share a color (craft reuses the
metrics green; career reuses the case peach) by design, to keep the palette short.
- **Tag · Leadership** — bg `#EEF3FF`, text `#1F3A8A` (blue).
- **Tag · AI** — bg `#FDE9E9`, text `#8A1F1F` (red).
- **Tag · Metrics** — bg `#E8F6EC`, text `#1F5B3A` (green).
- **Tag · Case** — bg `#FEF6DC`, text `#7A5B00` (amber).
- **Tag · Craft** — bg `#E8F6EC`, text `#1F5B3A` (green, = Metrics).
- **Tag · Career** — bg `#FEF6DC`, text `#7A5B00` (amber, = Case).

### Tertiary — Project illustration (optional thumbnails)
Project cards ship with a neutral hatched placeholder. If you add custom SVG
illustrations per project, their colors have **their own license and don't
belong to the closed system**: they're the visual signature of each piece, and
the contrast with the otherwise monochrome chrome is intentional. Keep those
colors confined to the thumbnail, over a neutral canvas.

### Tertiary — Critters (footer only)
Four `8px` dots at the foot, in fixed order, as a nod to the language of design
tools. They are **not** reused anywhere else.
- `#4DD86F` (green) · `#7C9CFF` (blue) · `#F2A5C4` (pink) · `#F59F3A` (orange).
  Yellow, when it appears, reuses Handson `#E5FF60`.

### Neutral
- **Paper** (`#FFFFFF`): the dominant canvas.
- **Paper-2** (`#FAFAF9`): row hover, subtle raised surfaces.
- **Paper-3** (`#F3F2EF`): disabled inputs, tertiary.
- **Ink** (`#141413`): primary text, headings, mark. Never `#000`.
- **Ink-2** (`#3F3D3A`): secondary text (bios, descriptions).
- **Ink-3** (`#84827D`): meta, mono labels, hints. The minimum allowed for body text.
- **Ink-4** (`#B5B3AE`): very soft hints, "·" separators, footer microcopy. Not
  for text that must be read with effort.
- **Rule** (`rgba(20,20,19,0.10)`): 1px hairline between sections, the
  alternative to shadows.
- **Rule-strong** (`#141413`): signature rule when an item needs a solid bottom
  border (see project title).

### Status
- **Danger** (`#C8312E`): form errors. Inline text + icon. Never a general accent.

### Named Rules

**The Purposeful Accent Rule.** Handson predominates in the hero and is allowed
elsewhere as long as it marks real action or emphasis (link, hover, CTA, key
word). What's forbidden is decorative use, not repetition. If a yellow doesn't
say "click me" or "this matters," it's surplus.

**The Tag Rule.** The tonal pills live exclusively in the note tag column.
Promoting them to any other surface corrupts the hierarchy.

**The Neutral Canvas Rule.** Free color lives only in project illustrations,
over a neutral background. Its charm is the contrast with the monochrome chrome;
pulling those colors out of the thumbnail breaks the system.

## 3. Typography

**Display / Headline / Title / Body Font:** Instrument Sans (400 Regular, 500
Medium, 600 SemiBold, 400 Italic). Fallback: system-ui, sans-serif.
**Label / Mono Font:** JetBrains Mono (400 Regular, 500 Medium). Fallback: SF
Mono, monospace.

**Character:** a high-detail geometric sans, at medium weight for display and
headlines, regular for body. The display isn't heavy bold: it's medium with
aggressive negative tracking (-0.045em) that gives the editorial-typographic
feel without becoming a poster. Contrast lives between scale (giant display vs
body) and cut (sans vs mono UPPERCASE), never in saturated color.

### Hierarchy
- **Display** (500, `clamp(3.5rem, 9vw, 8rem)`, `0.95` lh, `-0.045em` ls): the
  name in the hero ("Your Name."), a single line. The key word (wrapped in
  `<em class="mark-handson">`) carries a solid Handson block under its lower
  half, like a marker. Never `background-clip: text`, never a gradient.
- **Headline** (500 sans, `1.875rem`, `1.15` lh, `-0.01em` ls): section
  headings ("Track record.", "Work.", "Get in touch."). Same weight as display,
  smaller scale. Always with a final period.
- **Title** (500 sans, `1.0625rem`, `1.3` lh): project and note titles inside
  lists. In project cards they carry `border-bottom: 1px solid Ink`
  (Rule-strong): the black signs the item.
- **Lead** (400 sans, `1.125rem`, `1.6` lh): the opening paragraph below a
  section title. Max line 70ch.
- **Body** (400 sans, `1rem`, `1.55` lh): running text. Max line 65–75ch.
- **Meta** (400 mono, `0.75rem`, `0.04em` ls): metadata next to titles. In
  project cards meta drops to `0.625rem` (10px) UPPERCASE for density
  ("APP · WEB · IOS · LIVE").
- **Label** (500 mono, `0.6875rem`, `0.08em` ls, UPPERCASE): column labels in
  asymmetric layouts ("ABOUT ME"), navigation, buttons, footer microcopy.

### Named Rules

**The Final Period Rule.** Section headings end with a period: "Work." not
"Work". The period closes the phrase and gives the editorial cadence.

**The Highlight Rule.** The Handson highlight over the display applies to **a
single word**, as an opaque background block. Never over a long phrase, never
`background-clip: text`, never a gradient.

**The Tabular Mono Rule.** Displayed numbers use
`font-variant-numeric: tabular-nums` to align columns. Visual precision is not
optional.

**The Emphasis Rule.** To emphasize within body text, use `<strong>` (600 sans
weight) or, where it helps, the Handson accent on the word. Never a decorative
underline. Italic is reserved for loanwords and occasional quotes in sans
italic. (There is no serif in the system.)

## 4. Elevation

Flat by default. No card shadows, no hover lifts, no glassmorphism. Depth is
communicated with **hairlines** (`rgba(20,20,19,0.10)`, 1px) between sections
and with a background shift (`Paper` → `Paper-2`) on row hover. Shadows are
reserved for exactly one case: the diffuse halo under the status dot, which
communicates "it breathes."

### Shadow Vocabulary
- **halo-live** (`box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-focus) 22%, transparent)`):
  only on the Focus status dot in live state. Paired with a `halo-breathe`
  animation of 3.2s (disabled under `prefers-reduced-motion`).
- **halo-beta** (`box-shadow: 0 0 0 3px color-mix(in oklab, var(--color-handson) 22%, transparent)`):
  only on the Handson status dot in beta state.

### Named Rules

**The Flat-by-Default Rule.** Surfaces are flat at rest. No card, no button, no
nav carries a shadow. If you thought of adding `box-shadow`, first try a border,
a hairline, or a background shift.

**The Live Halo Rule.** Shadows exist to communicate life (live/beta status
dots). Decorating with shadow is forbidden.

## 5. Components

Each component leads with its character and specifies shape, color, states, and
behavior. All are `border-radius: 0` by default; pills and status dots are the
exception.

### Buttons
Compact, mono-uppercase, orthogonal. Three hierarchies:
- **Shape:** absolute rectangle, `border-radius: 0`. Padding `10px 16px`.
- **Typography:** mono label `0.6875rem`, `0.08em` letter-spacing, UPPERCASE,
  weight 500.
- **Primary** (`button-primary`): Handson background, Ink text. For affirmative
  actions (Contact, Submit).
- **Primary Hover:** inverts to Ink background, Handson text. No transform, no
  elevation. ~150ms ease-out transition on `background-color` and `color`.
- **Ghost** (`button-ghost`): Paper background, Ink text, 1px Rule border.
  Secondary action. Hover → Paper-2 background.
- **Ink** (`button-ink`): Ink background, Paper text. Tertiary or neutral action
  on light surfaces.
- **Focus visible:** 2px Handson outline with 2px offset. Never remove the focus
  ring.

### Tag Pills (note tags)
- **Tonal tag:** background from the tag palette (`#EEF3FF` etc.), text in the
  corresponding hue, `border-radius: pill`, padding `4px 10px`, mono label
  UPPERCASE. One tag per note.

### Status Dots
8px perfect circle, aligned to the baseline of adjacent text. Variants:
- **Live** (Focus `#4DD86F` + halo-live): production.
- **Beta** (Handson `#E5FF60` + halo-beta): private access, pre-launch.
- **Archived** (Ink-3 `#84827D` solid, no halo): discontinued.
- **Draft** (1px dashed Ink-3 circle, transparent inside): unpublished.

### Cards
- **Project Card.** A 4:3 thumbnail area on top (a neutral hatched placeholder
  by default, or your own image / custom SVG), with a 1px Rule border. Below:
  status dot + Title sans 500 with `border-bottom: 1px solid Ink`. Next line:
  mono UPPERCASE meta separated by `·`. Next line: Body description. The card
  has no color background and no shadow; the thumbnail is the visual weight.
- **Note Row.** A table row: title (Body) `·` dotted filler `·` tag pill `·`
  arrow `→`. Hover: Paper-2 background. Lives inside the container, with no side
  padding of its own.
- **CTA Card (Get in touch).** A horizontal composition with a mono label on the
  left and text + links on the right. No background, no border. The asymmetry is
  the card. The email is the primary link (bold, with a bottom border and
  Handson hover); the rest are secondary links.
- **Hairline rule** (`border-top: 1px solid var(--color-rule)`) separates
  sections, not cards.

### Inputs
- **Text Input.** Paper background, 1px Ink-3 bottom border, no side or top
  border. `border-radius: 0`. Padding `10px 12px`. Mono UPPERCASE label above.
- **Focus:** bottom border becomes Handson 2px, no glow.
- **Error:** Danger `#C8312E` bottom border, inline message below in Meta mono
  Danger.
- **Disabled:** Paper-3 background, Ink-3 text, no interaction.

### Navigation
- **Top nav.** Lockup on the left (mark + wordmark line 1 in mono caps
  + line 2 in sans Ink-3); items on the right (WORK, CONTACT) in mono UPPERCASE
  label with a generous gap. Active item: Ink color; inactive: Ink-3 with hover
  to Ink.
- **Hover:** color shift from Ink-3 to Ink in ~120ms. No transform.
- **Mobile (<768px):** collapses to a thin-line hamburger menu (1.5–2px), never
  to loose iconography.

### Wordmark & Lockup (signature)
- **Wordmark.** Line 1 in mono uppercase weight 500 (Ink) + line 2 in sans
  normal weight (Ink-3). All sans/mono, **no serif and no italic**. Minimum
  legible: 14px. Set both lines via `brand.wordmark` in `site.ts`.
- **Mark.** A neutral 1:1 Ink square with a single centered circle. 16px
  minimum. Variants: default and inverted. It's the favicon and the nav mark.
  Swap it for your own logo: edit `.pmark` in `globals.css` and
  `public/favicon.svg`.
- **Lockup.** Mark + mono-caps wordmark. Used in the nav (mark ~22px) and as the
  page mark.

### Footer
- **Microcopy** mono Ink-3 / Ink-4: "Estd in {year} · Last updated …" and
  "© {year} {owner}", centered. Corners carry a discreet stamp (set via
  `brand.pageCorner` in `site.ts`).
- **Critters.** Four 8px dots in fixed order (`green · blue · pink · orange`),
  centered above the microcopy, separated by `space-2`. A nod to design tooling.
  **Never** reused on another surface.

### Notes (optional section)
The `Notes.astro` component exists in full (a "Recent notes." section with an
archive, note rows, and tonal tags) but **is not wired into the homepage**: it
isn't imported in `index.astro`. When you enable it, follow the Note Row and Tag
Pill rules above. Until then, the tonal pills live only in this dormant component.

## 6. Do's and Don'ts

### Do:
- **Do** let Paper dominate and let each element earn its place: airy and
  selective, not dense or empty.
- **Do** end section headings with a final period ("Work." not "Work").
- **Do** use `font-variant-numeric: tabular-nums` on all displayed numbers.
- **Do** use 1px hairlines (`rgba(20,20,19,0.10)`) between sections; shadows only
  on live status dots.
- **Do** keep the right `lang` attribute. (English-first by default; add a
  locale switch with per-block `lang` attributes if you go multilingual.)
- **Do** align layouts asymmetrically: narrow column = mono UPPERCASE label,
  wide column = content.
- **Do** use Handson for action and emphasis where it helps, with the hero as
  its main home.
- **Do** let optional project illustrations have free color over a neutral
  canvas.
- **Do** support `prefers-reduced-motion` and `prefers-contrast: more` with
  clean fallbacks.
- **Do** use the mark as the favicon and a 16px+ nav lockup.

### Don't:
- **Don't** fall into blue dark mode + decorative emojis + purple gradients.
  That's the category, exactly what this is not.
- **Don't** use the SaaS template (giant hero metric + three icon-heading-text
  blue-CTA cards). An instant cliché.
- **Don't** add "creative" over-design: custom cursors, scroll-jacking, animated
  backgrounds, WebGL.
- **Don't** use `background-clip: text` with a gradient. The Handson highlight is
  an opaque background block, never a gradient over the text.
- **Don't** use `border-left` or `border-right` >1px as a color accent
  (side-stripes). Forbidden.
- **Don't** wrap everything in a card. Hairlines and asymmetry do the work;
  cards are the lazy answer.
- **Don't** pull the colors of project illustrations outside their thumbnail, or
  introduce new color into the site chrome. The chrome palette is closed: Paper,
  Ink (4 levels), Handson, Focus, Danger, tag tints, critters.
- **Don't** use `#000` or `#fff`: they are calibrated `Ink #141413` and
  `Paper #FFFFFF`, not substitutes.
- **Don't** decorate with shadows. If you thought of `box-shadow`, first try a
  border, a hairline, or a Paper→Paper-2 background shift.
- **Don't** turn the footer critters into a pattern. One appearance, one time.
- **Don't** describe the site as "brutalist." It's warm editorial minimalism
  with Swiss structure.
