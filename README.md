# Gridwork

A ready-made, minimal **portfolio website**. One clean page that shows who you
are, lists your work, and lets people contact you. You change the words, add
your projects, and publish it. No design or heavy coding required.

Made for designers, product people, and anyone building their first real site,
including folks who are just getting comfortable working alongside an AI coding
assistant. If that's you, this README points out the easy path at every step.

Design idea: *"The Quiet Catalog"* — a calm, well-edited page, not a loud
landing page. Warm whites, confident typography, one accent color, lots of
breathing room. The full visual system is in [`DESIGN.md`](./DESIGN.md).

> **New here? Read this top to bottom once.** It's written so you can follow it
> even if you've never shipped a website before.

---

## What it's built with (the "stack")

You don't need to understand any of this to use the template, but here's what's
under the hood so nothing feels like a black box:

| Piece | What it is | Why it's here |
|---|---|---|
| **[Astro](https://astro.build)** | A website framework | Builds a fast, plain static site (just HTML/CSS), great for portfolios. |
| **[Tailwind CSS v4](https://tailwindcss.com)** | A styling system | Powers the look without you writing CSS from scratch. |
| **MDX** | Markdown for content | Each project and note is a simple text file you can edit like a doc. |
| **Node.js + npm** | The toolchain | Runs the site on your computer and builds it for the web. |

The result is a **static site**: fast, cheap (often free) to host, and hard to
break.

---

## The easy path: let an AI assistant drive

If you use an AI coding assistant (**Claude Code**, **Cursor**, **GitHub
Copilot**, or similar), you can do almost everything in this README just by
opening the project folder in that tool and *describing what you want in plain
language*. You don't have to memorize commands.

Throughout this README, look for **🤖 Ask your assistant** boxes. Each one has a
message you can copy and paste to your AI. It will read the project and do the
work, explaining each step.

> **🤖 Ask your assistant — first contact**
>
> "This is an Astro portfolio template. Check whether I have Node.js (version 18
> or newer) and npm installed. If I don't, tell me exactly how to install them
> for my operating system. Then install this project's dependencies and start
> the local dev server so I can see the site in my browser. Explain what you're
> doing at each step."

You can still do everything by hand, the manual steps are right below each box.

---

## 1. Get the project onto your computer

Two options:

- **Use this template (recommended):** on the GitHub page, click the green
  **"Use this template" → "Create a new repository"** button. That makes your
  own copy. Then download it (next step).
- **Or download directly:** click the green **"Code"** button → **"Download
  ZIP"**, and unzip it.

To get it locally with git (if you made your own repo), open a terminal and run:

```bash
git clone <your-repository-url>
cd gridwork
```

(Replace `<your-repository-url>` with the link from your repo's green "Code"
button.)

---

## 2. What you need installed

- **Node.js 18 or newer** (this also gives you `npm`). Check what you have by
  running `node -v` in your terminal. If you see a version number ≥ 18, you're
  set. If it errors or shows something older, install the latest **LTS** version
  from [nodejs.org](https://nodejs.org). (Or use the 🤖 box above and let your
  assistant handle it.)
- **A code editor.** [VS Code](https://code.visualstudio.com) is free and the
  most common. It's also where assistants like Cursor or Claude Code live.
- **Comfort opening a terminal.** On macOS it's the "Terminal" app; on Windows,
  "PowerShell" or the VS Code terminal. You only need to paste a few commands.

---

## 3. Run it on your computer

In the project folder, run these two commands once:

```bash
npm install      # downloads the building blocks (only needed the first time)
npm run dev      # starts a live preview
```

Then open the address it prints (usually **http://localhost:4321**) in your
browser. Leave `npm run dev` running while you edit, the page updates itself as
you save files.

To stop it, press `Ctrl + C` in the terminal.

---

## 4. Make it yours (the configuration, explained)

This is the important part, and it's deliberately simple: **almost everything
you see on the page is text, and all of that text lives in one file:**

```
src/config/site.ts
```

Open it in your editor. It's heavily commented. You'll see clearly labeled
sections, just replace the placeholder values (things like `"Your Name"` and
`you@example.com`) with your own. You do **not** need to touch any other code
file to launch your version.

> **🤖 Ask your assistant — fill it in by chatting**
>
> "Open `src/config/site.ts` and help me make this portfolio mine. Ask me for my
> name, job title, location, a short bio, my links (email, GitHub, LinkedIn),
> and my key stats, then fill in the file for me. Keep the existing structure
> and comments."

### What each part of `site.ts` controls

| Section | Controls |
|---|---|
| `site` | The browser tab title, the description search engines show, your live URL, and social-share info (SEO). |
| `brand.wordmark` | The two-line logo text in the top-left (e.g. `"YOUR"` / `"Name"`). |
| `brand.pageCorner` | The small stamps in the page corners. |
| `theme.accent` | **Your accent color** (the highlight behind your name). Change one value to re-skin the whole site. |
| `owner` | Your name, title, location, and start year (used in the footer + SEO). |
| `nav` | The labels of the two nav links (Work, Contact). |
| `hero` | The big headline, the small tags under it, and your "About me" blurb. |
| `stats` | The three numbers in "Track record" (e.g. years of experience). |
| `work` | The heading + intro line above your projects. |
| `notes` | Text + tag list for the optional notes section (see below). |
| `getInTouch` | Your contact line and links. The first "primary" channel shows as your bold email. |

### Your projects (the cards in "Work")

Each project is one small file in `src/content/projects/`. The template ships
three demo files (`project-one.mdx`, etc.). To add yours, copy one of them,
rename it, and edit the fields at the top:

```
---
title: "My Project"
status: "live"        # live · beta · archived · draft  (colors the little dot)
year: 2025
role: "Solo · Founder"
industry: "Web · SaaS"
meta: "WEB · SAAS · LIVE"   # the small label line on the card
url: "https://myproject.com"  # where the card links to (optional)
summary: "One or two sentences describing it."
order: 0              # lower number = shown first; the home page shows the top 3
---
```

Delete the demo files you don't want. The rules for these fields live in
`src/content.config.ts`.

> **🤖 Ask your assistant — add a project**
>
> "Add a new project to this portfolio. It's called [name], it's [live/beta], a
> [web app/etc.], my role was [role], and it lives at [url]. Create the right
> file in `src/content/projects/` following the existing examples, and set its
> order so it shows on the home page."

### A few more touches

- **Favicon** (the little icon in the browser tab): replace
  `public/favicon.svg`.
- **Site URL**: set your real domain in `astro.config.mjs` (the `site:` line)
  and in `public/robots.txt`, so links and the sitemap are correct.
- **Notes section**: a second type of content (short writing) ships ready but is
  turned off by default. See "Optional: turn on the notes section" below.

---

## 5. Commands you'll use

| Command | What it does |
|---|---|
| `npm run dev` | Start the live local preview. |
| `npm run build` | Build the final site into a `dist/` folder + check for errors. |
| `npm run preview` | Preview that final build locally. |
| `npm run check` | Just check for errors, without building. |

---

## 6. Publish it on the internet (deploy)

The simplest free option is **[Vercel](https://vercel.com)**: you connect your
GitHub repository, and Vercel automatically detects Astro, builds it, and gives
you a live URL. Whenever you push changes to GitHub, it re-publishes itself.

The short version:

1. Push your project to a GitHub repository (if you used "Use this template",
   it's already there).
2. Create a free Vercel account and click **"Add New… → Project"**.
3. Pick your repository. Vercel detects Astro on its own, just click **Deploy**.
4. Once live, set your real domain in `astro.config.mjs` (`site:`).

If any of that feels unfamiliar, hand it to your assistant:

> **🤖 Ask your assistant — deploy to Vercel**
>
> "I want to publish this Astro site on Vercel for free. Walk me through it from
> the beginning: help me push this project to GitHub if it isn't already, create
> a Vercel project connected to that repo, and deploy it. Tell me exactly what to
> click on each screen. After it's live, update the `site:` value in
> `astro.config.mjs` to match my new URL and explain why that matters."

(Netlify and GitHub Pages also work and are free, since this is a static site.
Vercel is just the gentlest starting point.)

---

## Project structure (for the curious)

```
src/
  config/site.ts        # ← the one file you edit most
  content.config.ts     # the rules for projects + notes
  content/
    projects/*.mdx       # one file per project
    notes/*.mdx          # one file per note
  components/            # the building blocks (they read from site.ts)
  layouts/Layout.astro   # the page shell + SEO
  pages/index.astro      # the single page
  styles/globals.css     # colors, fonts, and component styles
public/                  # favicon, robots.txt, images
```

## Optional: turn on the notes section

A second content type (`notes`, for short writing) ships with the template as a
working example, but it isn't shown on the home page by default. To enable it,
render `src/components/sections/Notes.astro` inside `src/pages/index.astro`. (Or
just ask your assistant: "turn on the notes section on the home page.")

## More docs

- [`DESIGN.md`](./DESIGN.md) — the visual system (colors, type, components).
- [`PRODUCT.md`](./PRODUCT.md) — how to decide what your site should say.
- [`ROADMAP.md`](./ROADMAP.md) — what's included and ideas to extend it.
- [`CLAUDE.md`](./CLAUDE.md) — conventions if you edit this with an AI assistant.

## License

MIT — see [`LICENSE`](./LICENSE). Template by Pedro Conchas. Make it yours.
