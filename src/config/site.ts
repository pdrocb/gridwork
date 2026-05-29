/**
 * site.ts — Single source of truth for all editable site content.
 *
 * This is the ONLY file you need to edit to make this portfolio your own:
 * text, links, stats, brand and accent color all live here. Components read
 * from `siteConfig` and never hardcode copy. The shape (`SiteConfig`) is what
 * a future CMS would return, so swapping the source later changes nothing in
 * the components.
 *
 * Sections below follow the page top-to-bottom: site/SEO, brand + theme,
 * owner, nav, then hero → stats → work → notes → get in touch.
 *
 * A few fields accept inline HTML for emphasis (marked `[HTML allowed]`).
 */

type NavItem = { key: "work" | "contact"; label: string }; // label is editable; the section it links to is fixed in code
type Stat = { n: string; plus: boolean; title: string; description: string; meta: string };
type Channel = { label: string; href: string; primary?: boolean };
type NoteTag = { key: string; label: string };

export type SiteConfig = {
  // ── Global / SEO ────────────────────────────────────────────────
  site: {
    title: string; // <title> + og:title default
    description: string;
    url: string; // canonical / absolute URLs base
    name: string; // og:site_name
    locale: string; // og:locale, e.g. "en_US"
    ogImage?: string; // social share image (leave empty until you have one)
    twitterHandle?: string; // e.g. "@yourhandle"
  };

  // ── Brand + Theme (logo and colors) ─────────────────────────────
  brand: {
    wordmark: { line1: string; line2: string }; // top-left logo, e.g. "YOUR" / "Name"
    pageCorner: { left: string; right: string }; // sticky corner stamps
  };
  theme: {
    accent: string; // highlight color (the marker/underline)
    accentInk: string; // text color on top of the accent
  };

  // ── Owner identity (footer + SEO) ───────────────────────────────
  owner: {
    fullName: string; // footer copyright
    title: string;
    location: string;
    established: number; // founding year, footer "Estd in"
  };

  // ── Navbar (labels only) ────────────────────────────────────────
  nav: NavItem[];

  // ══ Sections, in page order ═════════════════════════════════════
  hero: {
    headlineLead: string; // first part of the H1 (free copy, not necessarily a name)
    headlineAccent: string; // highlighted part of the H1
    tokens: string[]; // small mono tags under the H1
    about: {
      eyebrow: string; // small label under the about headline
      headline: string; // [HTML allowed] wrap emphasis with <span class="acc">…</span>
      bio: string;
    };
  };
  stats: {
    headline: string;
    tagline1: string; // shown bold, leads the tagline
    tagline2: string; // rest of the tagline
    rows: Stat[];
  };
  work: {
    headline: string;
    description: string;
  };
  notes: {
    headline: string;
    description: string;
    viewAllLabel: string;
    archive: { label: string; noun: string; sinceLabel: string };
    tags: NoteTag[];
  };
  getInTouch: {
    headline: string;
    replyTime: string;
    bio: string; // [HTML allowed] inline emphasis with <em>…</em>
    channels: Channel[]; // first `primary` is rendered as the bold email; the rest as links
  };
};

export const siteConfig: SiteConfig = {
  site: {
    title: "Your Name — Portfolio",
    description:
      "Your Name. Designer and builder. One line about what you do and where you're based.",
    url: "https://example.com",
    name: "Your Name",
    locale: "en_US",
    ogImage: undefined,
    twitterHandle: undefined,
  },

  brand: {
    wordmark: { line1: "YOUR", line2: "Name" },
    pageCorner: { left: "YN · 26", right: "Your City · XX" },
  },
  theme: {
    accent: "#E5FF60",
    accentInk: "#0A0A0A",
  },

  owner: {
    fullName: "Your Name",
    title: "Designer & Builder",
    location: "Your City, XX",
    established: 2018,
  },

  nav: [
    { key: "work", label: "Work" },
    { key: "contact", label: "Contact" },
  ],

  hero: {
    headlineLead: "Your",
    headlineAccent: "Name",
    tokens: ["DESIGN · BUILD · SHIP", "BASED IN YOUR CITY", "OPEN TO WORK"],
    about: {
      eyebrow: "About me",
      headline:
        'Designer and builder. <span class="acc">I ship real products</span>. From idea to live.',
      bio: "Replace this with two or three sentences about who you are and what you do. Keep it concrete: what you build, who you've worked with, what you care about. Every word on this page lives in src/config/site.ts.",
    },
  },

  stats: {
    headline: "Track record.",
    tagline1: "Hands-on. Always.",
    tagline2: "Swap these numbers and labels for whatever proves your experience best.",
    rows: [
      {
        n: "8",
        plus: true,
        title: "Years of experience",
        description: "From early-stage to scale.",
        meta: "Since · 2018",
      },
      {
        n: "20",
        plus: true,
        title: "Projects shipped",
        description: "Across web, mobile, and brand.",
        meta: "Solo & teams",
      },
      {
        n: "3",
        plus: false,
        title: "Startups",
        description: "Founded, joined, or advised.",
        meta: "Builder",
      },
    ],
  },

  work: {
    headline: "Work.",
    description: "A few things I've built: in production, in beta, or in progress.",
  },

  notes: {
    headline: "Recent notes.",
    description:
      "Short notes on craft, process, and the things I'm learning along the way.",
    viewAllLabel: "View all →",
    archive: { label: "Archive", noun: "notes", sinceLabel: "Since ·" },
    tags: [
      { key: "leadership", label: "Leadership" },
      { key: "ai", label: "AI" },
      { key: "metrics", label: "Metrics" },
      { key: "craft", label: "Craft" },
      { key: "career", label: "Career" },
    ],
  },

  getInTouch: {
    headline: "Get in touch.",
    replyTime: "Reply · within a day.",
    bio: 'Always glad to talk <em class="not-italic font-medium text-[var(--color-ink)]">product</em>, design, or building things. Replace this line in site.ts.',
    channels: [
      { label: "you@example.com", href: "mailto:you@example.com", primary: true },
      { label: "GitHub", href: "https://github.com/yourhandle" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/yourhandle" },
    ],
  },
};
