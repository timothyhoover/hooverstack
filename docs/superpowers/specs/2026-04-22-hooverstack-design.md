# hooverstack.com — design spec

**Date:** 2026-04-22
**Owner:** Tim Hoover
**Status:** Approved design, ready for implementation plan

---

## 1. Overview

A personal brand site at `hooverstack.com` — a hub for Tim Hoover's professional presence, experience, and writing. Replaces the existing `timhoover.dev` résumé site with a more distinctive, "builder-forward" brand presence. Leads with **experience** (career chapters + AI work) at launch; portfolio returns in v2 once new flagship projects exist.

### Primary goals, ranked

1. **Credibly present Tim's experience** — especially the current AI-focused work at DoorLoop — in a way that stands out to senior tech companies.
2. **Support future fractional CTO inquiries** — discoverable through the work, never advertised.
3. **Support future job opportunities** — the site reads as "this person builds things," not "this person wants a job."
4. **Be a home for writing** — empty at launch, grows as Tim publishes on LinkedIn Pulse.

### Non-goals for v1

- Advertising availability for fractional CTO work or new roles (day-job sensitivity — see §2).
- A portfolio / `/work` section. Deferred to v2; Tim doesn't have new flagship projects ready, and shipping with only older work would undercut the "builder" framing.
- Hosting in-house blog content (LinkedIn Pulse serves as the blog CMS for v1).
- Shipping the "chat with my work" AI feature (deferred to v2; source material is thin at launch).

---

## 2. Positioning & constraints

### Positioning: "Builder who ships AI"

The site leads as a builder's / maker's site — showcase of experience, AI work shipped, occasional writing. It does **not** advertise services ("Fractional CTO available"), jobs ("Looking for roles"), or include CTAs that read as actively job-hunting.

**Primary audience read:** senior tech company engineering leaders (CTOs, VPEs, hiring managers) who respect hand-crafted sites and pattern-match on AI product + AI-first team leadership signals.

**Secondary audience read:** startup founders evaluating fractional CTO candidates, and peer engineers reading the blog.

### Tone

Confident, understated, hand-crafted. Peer-level — writing for people who get it, not explaining to strangers. A bit of personality, zero selling.

### Constraints

**Day-job sensitivity.** Tim is currently Engineering Manager at DoorLoop. Describing what he *publicly builds* at DoorLoop (AI financial reporting products, AI-first team workflows) is fine. Describing internal strategy, roadmap, pricing, or unshipped work is not. The line: "what any public observer of the DoorLoop product could describe" → ok; "what only an insider could know" → not ok.

**Education presentation.** Tim's degree is a music BA from Liverpool John Moores University (2011–2014). The site presents it as simply "BA, Liverpool John Moores University" without listing a subject. This is accurate and avoids the tech-recruiter pattern-match away from non-CS degrees. Tim can disclose the subject in interviews or conversation if asked.

**Universal Music / Decca Records framing.** Previous role at Universal Music / Decca Records (2014–2017) is presented as a software engineering role — not as "music programming." Still a prestigious company credit.

### Reference

[edtsue.com](https://edtsue.com) is the primary reference site — structure, blog-on-LinkedIn pattern, signature animations, single-accent dark palette. We borrow the approach, not the specifics. We explicitly do **not** reuse his neon green (`#C8FF00`), his font (Space Grotesk), his easter egg (Pac-Man), or his section names ("Greatest Hits", "Adventures in Strategy").

---

## 3. Visual design

### Palette — "Miami Vice"

A near-black base with dual neon accents — magenta + cyan — inspired by Miami Beach vice/synthwave without being costume-y.

```
--bg            #0a0b10   near-black base
--bg-2          #121218   subtle elevation
--bg-card       #17171f   cards / surfaces
--text          #f2f2ee   off-white
--muted         #878192   secondary text
--muted-2       #555560   tertiary / labels
--accent-hot    #ff3d8a   magenta (primary accent)
--accent-cool   #5ef2ff   cyan (secondary accent)
--border        rgba(255, 255, 255, 0.07)
--border-hi     rgba(255, 255, 255, 0.14)
```

The hero name uses a gradient from white → cyan → magenta. Outside the hero, accents are used sparingly (one per section — magenta on CTAs and hover states, cyan on external links, LinkedIn link, and mid-text highlights).

### Typography

Two faces, self-hosted:

- **Clash Display** (700 / 900) — hero name, section headings. Display.
- **DM Sans** (300 / 400 / 500, italic 300) — body, UI, labels. Text.

Type scale (fluid, `clamp()` for hero):

```
hero-name:      clamp(72px, 13vw, 180px)   Clash Display 900, -0.04em tracking, 0.88 line-height
h1:             clamp(40px, 5vw, 64px)     Clash Display 700, -0.03em tracking
h2:             clamp(28px, 3.2vw, 44px)   Clash Display 700, -0.02em tracking
h3:             20px                       Clash Display 500, -0.015em tracking
statement:      18px                       DM Sans 500
body:           16px                       DM Sans 400, 1.6 line-height
sub:            14px                       DM Sans 400, 1.55 line-height, muted color
label:          11px                       DM Sans 500, uppercase, 0.18em tracking
```

### Layout tokens

```
--max-w         1200px
--gutter        clamp(24px, 5vw, 80px)
--radius        10px
--radius-lg     16px
```

---

## 4. Sitemap

```
hooverstack.com/
├── /              Home (hero + Experience timeline + Notes + footer)
├── /about         Long-form narrative — the journey, in Tim's voice
└── /notes         Writing index (teaser cards → LinkedIn)
```

**Deferred to v2:**

- `/work`, `/work/[slug]` — returns when Tim has new flagship projects to feature
- `/uses` — builder-site flex; easy to add later
- `/api/chat` — "chat with my work" AI endpoint

---

## 5. Homepage structure

Scroll order:

1. **Nav** (sticky, blur on scroll) — `Hoover/Stack` brand left · `About` `Notes` `LinkedIn ↗` right. LinkedIn link uses cyan accent color.

2. **Hero** — full viewport, content anchored low-left.
    - Eyebrow: `MIAMI BEACH · EN / ES`
    - Massive name: `Tim\nHoover.` — gradient white → cyan → magenta, period in solid magenta
    - **Statement** (18px, 1 line): `Engineering leader shipping AI-native software.`
    - **Sub** (14px muted, 2 lines): `Engineering Manager at DoorLoop, leading AI financial reporting and AI-first team collaboration. Previously engineering at Porter. Miami Beach, EN / ES.`
    - CTA, single: `Read the story ↓` (cyan outline button) — anchor to the Experience section
    - Floating accent dots (2–3 of them, one magenta, one cyan) with subtle breathing animation

3. **Experience** — horizontal scroller, 5 cards (newest first). Each card is tall enough to show full content without scrolling inside.

    Card structure:
    ```
    ┌──────────────────────────────┐
    │ 2023 — present   ● Current   │   (label row, magenta dot if current)
    │                              │
    │ DoorLoop                     │   (h3 company name, Clash)
    │ Engineering Manager          │   (muted, DM Sans 500)
    │                              │
    │ [1–3 bullet highlights]      │   (DM Sans 400, tight line-height)
    │                              │
    │ Miami Beach · [tags]         │   (label row, muted)
    └──────────────────────────────┘
    ```

    At the end of the scroller: a `Full story →` link to `/about`.

4. **Notes** — horizontal scroller, 4–6 cards.
    - Card: AI-generated cover image, title, summary, `Read on LinkedIn →`
    - At launch: empty state with a tasteful placeholder message and a link to LinkedIn
    - `See all notes →` link to `/notes`

5. **Footer** — tiny.
    - Left: `Say hello — tim@hooverstack.com` (mailto) and `LinkedIn ↗`
    - Right: `Built with Astro · v1.0`
    - Micro-copyright line

### Experience timeline content (v1)

In reverse chronological order. Four cards total — the pre-software era is consolidated into a single card (see decision notes below).

1. **DoorLoop — Engineering Manager** (May 2023 – present · Miami Beach)
    - Building AI-powered financial reporting products.
    - Established AI-first team collaboration workflows for the engineering org.
    - Part of the team behind DoorLoop's Series B ($100M, 2024).
    - Speaking: *Optimizing Web Performance with Angular* — DevFest Miami 2024.
    - Tags: `AI` · `product` · `engineering leadership`
    - `current: true` — shows the magenta dot indicator

2. **Porter — Software Engineer** (Sep 2021 – 2023 · Miami Beach)
    - Built product and engineering on Porter — the multi-vendor ordering platform (QR-code digital ordering for food halls, breweries, festivals, food trucks, and venues).
    - Now at 300,000+ active users.
    - Tags: `full-stack` · `product` · `marketplace`

3. **Freelance — Software Engineer** (2018 – 2021 · Madrid)
    - Built custom websites for real estate companies.
    - Tags: `full-stack` · `consulting`

4. **Before software** (2011 – 2017 · London · Liverpool)
    - Audio Engineer / Producer at Universal Music / Decca Records (2014 – 2017).
    - BA, Liverpool John Moores University (2011 – 2014).
    - Pivoted to software engineering in 2018.
    - No tags (distinct from software-era cards).

### Design notes on the pre-software card

This card uses the same outer shell as the software-era cards for visual consistency, but the copy is intentionally plain — no self-aware hedging like "before tech" or "unusual background." Framing is factual: two roles, the pivot year. Anyone reading carefully sees a range-of-disciplines builder; anyone skimming sees a completed career arc that hits the ground in software in 2018. `/about` carries the richer narrative version of the pivot for anyone who clicks through.

---

## 6. Content model

Astro Content Collections, schemas in `src/content/config.ts` (Zod).

### Note (`src/content/notes/*.json`)

```ts
{
  title: string,
  summary: string,           // 1–2 sentences
  date: string,              // ISO
  linkedin_url: string,      // target article
  cover_image: string,       // path
  tags?: string[]
}
```

At launch: zero notes. Homepage Notes section shows an empty state. First post seeded before soft launch.

### Experience (typed data, not a content collection)

Because experience entries are few (5 at launch) and structural, they live as a typed TypeScript data file, not a content collection. Cleaner for rendering, simpler to edit, and avoids overkill schemas.

```ts
// src/data/experience.ts
export type Experience = {
  company: string;
  role: string;
  start: string;          // "May 2023" / "2018"
  end: string | "present";
  location: string;
  current?: boolean;      // shows the "Current" dot
  highlights: string[];   // 1–3 bullets
  tags: string[];
  talks?: Talk[];         // optional speaking items for this era
};

export type Talk = {
  title: string;
  event: string;
  year: string;
  url?: string;
};

export const experience: Experience[] = [ /* ... */ ];
```

### About page content (`src/pages/about.mdx`)

Single MDX file placed directly under `src/pages/` — Astro treats it as a route natively, no content-collection plumbing needed. Frontmatter sets `layout: ../layouts/base-layout.astro` to wrap with the standard chrome. Long-form narrative essay covering the journey (Liverpool → London → Madrid → Miami, Universal Music → freelance → Porter → DoorLoop), focusing on how Tim ended up where he is and what he's building now.

### DoorLoop mention

DoorLoop is the top Experience card. It is the featured current chapter, with AI work called out explicitly. It is **not** used as a pitch for the company or a services page.

---

## 7. Animations & delight

All animations are hand-rolled in TypeScript / CSS — no `framer-motion`, no scroll library. Keeps bundle small and the hand-crafted feel intact.

### Cursor trail

- Eight dots following the mouse with easing
- Gradient magenta (`#ff3d8a`) → cyan (`#5ef2ff`) from front to tail
- Size 7px → 3px, opacity 0.9 → 0.3
- Implementation: vanilla TS module `src/lib/cursor-trail.ts`, loaded via a `<script>` tag on the base layout. No React runtime cost.
- Hidden on touch devices and when `prefers-reduced-motion: reduce`

### Typewriter reveal

- Applied to the hero statement and section headings
- Character-by-character reveal, blinking cursor that removes itself after 1.2s idle
- Implementation: vanilla TS module `src/lib/typewriter.ts`, triggered per element via `data-typewriter` attribute and IntersectionObserver
- Respects `prefers-reduced-motion`

### Scroll reveals

- Sections fade + translate up 16px on first intersection
- Pure CSS transition + IntersectionObserver in one tiny script
- Respects `prefers-reduced-motion`

### Nav blur

- `position: sticky`, `backdrop-filter: blur(20px)`
- Opacity of background ramps from 0 to 0.92 as user scrolls past hero (IntersectionObserver toggles a class)

### Hover / transitions

- All interactive elements: 200–280ms transitions on color, background, border-color, transform
- No bouncy physics, no spring curves — straight ease or ease-out

### Accent dot breathing

- The floating magenta and cyan dots in the hero have a subtle pulse: opacity 0.6 ↔ 1.0 over 2.5s, out of phase
- Pure CSS keyframes

---

## 8. Easter egg: hidden terminal

### Trigger

Press **~** (tilde) anywhere on any page. A terminal overlay slides in from the bottom.

### Commands (v1)

```
help            Show command list
whoami          Brief bio block (name, role, location, AI focus)
ls              List sections (about/, notes/)
open <thing>    Open a link by name
                  e.g. "open linkedin"    → LinkedIn profile
                       "open github"      → github profile
                       "open email"       → mailto:tim@hooverstack.com
                       "open cv"          → PDF resume
                       "open doorloop"    → doorloop.com
                       "open porter"      → porter site (if public)
cd <section>    Navigate ("cd about", "cd notes", "cd /")
contact         Show email and LinkedIn
clear           Clear terminal output
exit            Close terminal (also: Esc)
```

Unknown commands get a snarky one-liner (e.g. `command not found: sudo make-me-a-sandwich`).

### Implementation

- React island `terminal.tsx`, lazy-loaded — not in the main bundle, fetched only on first tilde press
- Renders as a full-width overlay panel at the bottom of the viewport, ~40vh tall, magenta-bordered top edge
- Command state in a `useReducer`; history arrow-up / arrow-down navigation
- Commands registered in `src/lib/terminal/commands.ts`, extensible

---

## 9. Technical architecture

### Stack

- **Framework:** Astro 4 (SSG + islands)
- **Islands framework:** React 18 + TypeScript — used **only** for the terminal easter egg (the one interactive bit with enough state to justify React). Small animations (cursor trail, typewriter, scroll reveal, nav blur) are vanilla TS modules. This keeps React out of the homepage bundle until the user actually opens the terminal.
- **Styling:** Tailwind v4 on top of CSS custom property tokens in `src/styles/tokens.css`. Tailwind reads tokens via `@theme`. Vanilla CSS for cases where it's cleaner (e.g. the cursor trail positioning).
- **Content:** Astro Content Collections with Zod schemas for notes. MDX for `/about`. Plain typed TS data file for experience.
- **Fonts:** Self-hosted Clash Display + DM Sans (`.woff2` in `public/fonts/`), preloaded via `<link rel="preload">`.
- **Images:** Astro's built-in `<Image>` component for responsive / AVIF optimization.

### Project structure

All files and folders use **kebab-case**, including React components. Exported identifiers inside files remain PascalCase for React components (e.g. `export function Terminal()` inside `terminal.tsx`).

```
hooverstack/
├── src/
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.mdx                 # MDX-as-page, uses base-layout via frontmatter
│   │   └── notes/
│   │       └── index.astro
│   ├── content/
│   │   ├── config.ts                 # Zod schema for notes collection
│   │   └── notes/
│   │       └── (seeded before launch — empty at scaffold)
│   ├── data/
│   │   └── experience.ts
│   ├── components/
│   │   ├── nav.astro
│   │   ├── hero.astro
│   │   ├── experience-scroller.astro
│   │   ├── experience-card.astro
│   │   ├── notes-scroller.astro
│   │   ├── note-card.astro
│   │   ├── footer.astro
│   │   ├── terminal.tsx              # React island, lazy-loaded on first ~ press
│   │   └── ui/
│   │       ├── button.astro
│   │       └── tag.astro
│   ├── layouts/
│   │   └── base-layout.astro
│   ├── styles/
│   │   ├── tokens.css
│   │   └── global.css
│   └── lib/
│       ├── cursor-trail.ts           # vanilla TS — 8-dot trail, rAF loop
│       ├── typewriter.ts             # vanilla TS — reveals [data-typewriter] nodes
│       ├── scroll-reveal.ts          # vanilla TS — IntersectionObserver
│       ├── nav-blur.ts               # vanilla TS — toggles blur class at scroll threshold
│       ├── terminal-trigger.ts       # listens for ~ and lazy-imports terminal island
│       └── terminal/
│           ├── commands.ts
│           └── types.ts
├── public/
│   ├── fonts/
│   ├── og/
│   ├── favicon.svg
│   └── resume.pdf
├── docs/
│   └── superpowers/
│       └── specs/
│           └── 2026-04-22-hooverstack-design.md
├── astro.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

### Key dependencies

- `astro`, `@astrojs/react`, `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/tailwind`
- `react`, `react-dom`
- `tailwindcss@^4`
- `typescript`, `@types/react`

No `framer-motion`, `gsap`, or other animation libraries. No `next-mdx-remote`, no UI framework (shadcn etc.).

### Unit boundaries

Each component file has a single clear responsibility — one visual block or one interaction. React islands export one component; Astro components are ~80 lines or less. The terminal is the largest unit; commands live in their own module so adding new ones doesn't touch the terminal UI.

---

## 10. Deployment & ops

- **Hosting:** Vercel (free tier is sufficient). Zero-config for Astro.
- **Domain:** `hooverstack.com` primary. `timhoover.dev` → **301 redirect** to `hooverstack.com` (wildcard — all paths).
- **Email:** `tim@hooverstack.com` as a Cloudflare Email Routing forwarding alias → Tim's existing inbox. No Google Workspace paid seat.
- **Analytics:** Plausible (~$9/mo). Self-hosted or hosted. Script added in `base-layout.astro`. No cookies, no banner.
- **SEO:**
    - Per-page `<title>`, `<meta name="description">`, OG tags, Twitter card tags
    - 3 OG images at launch: `og/home.png`, `og/about.png`, `og/notes.png` (static, generated once — design-system-matching card with headline text)
    - `sitemap.xml` auto-generated via `@astrojs/sitemap`
    - `robots.txt` in `public/` — allow all, point to sitemap
- **Repo visibility:** **Public** on GitHub. Readme includes a short "how this site is built" note — on-brand for a builder.
- **CI:** Vercel handles preview + prod deploys. No separate CI needed at launch.

---

## 11. Accessibility & performance budget

### Accessibility

- Cursor trail, typewriter, scroll reveals all respect `prefers-reduced-motion: reduce` (degrade to instant / no motion).
- Color contrast: body text on bg meets WCAG AA. Muted text is used only for supporting copy, not critical info.
- Keyboard: all interactive elements focusable with visible focus rings (magenta 2px outline + 2px offset).
- Terminal overlay is closable with Esc and has proper `role="dialog"` and focus trap when open.
- Images have meaningful `alt` text.

### Performance budget

- **Lighthouse Performance ≥ 95** on the homepage, mobile and desktop.
- JS shipped on homepage before any user interaction: **≤ 15KB gzipped** (cursor trail + typewriter + scroll reveal + nav blur + terminal trigger listener — all vanilla TS, no React).
- Additional JS on first `~` press: ~45KB gzipped (React runtime + terminal island). One-time cost, cached thereafter.
- CSS shipped on homepage: **≤ 14KB gzipped**.
- No blocking third-party scripts. Plausible loads async.
- Hero renders with font fallback; web fonts swap in when loaded (`font-display: swap` on preloaded Clash Display and DM Sans).

---

## 12. Out of scope / deferred

### v2 candidates (not in v1)

- **Portfolio / `/work` section** — returns when Tim has new flagship projects worth showcasing. Design will likely reuse the experience-scroller pattern for consistency.
- **"Chat with my work"** — AI chat trained on experience + writing. Requires an API route, embeddings, and meaningful source material.
- **In-house blog posts** — MDX infrastructure is wired, but unused at launch. First posts live on LinkedIn.
- **`/uses` page** — easy to add later.
- **Newsletter signup** — can add a card linking to a future LinkedIn Newsletter.
- **Spanish localization** — Tim is bilingual; i18n is a deliberate v2 choice.
- **Dedicated `Speaking` section** — promotes from "inside Experience card" to its own section when Tim has 3+ talks.

### Explicitly not doing

- Contact form (reads as "hire me" — use email link instead).
- Calendly embed (reads as "open for meetings" — use email link instead).
- Testimonials / client logo wall (reads as services page — not on-brand for builder positioning).
- Any "Available for" / "Hire me" / "Open to work" language anywhere.
- Listing "Music" as the degree subject. Present as "BA, Liverpool John Moores University."

---

## 13. Success criteria

The site is considered shipped when:

1. Homepage, `/about`, `/notes` all render at production quality.
2. `timhoover.dev` 301s to `hooverstack.com`.
3. `tim@hooverstack.com` receives mail and forwards correctly.
4. Lighthouse Performance ≥ 95 on mobile and desktop for the homepage.
5. Cursor trail, typewriter, scroll reveals, nav blur, and terminal easter egg all work and respect reduced-motion.
6. Works on iPhone Safari, Chrome desktop, Firefox desktop at minimum.
7. Plausible is reporting visits.
8. The site is live at `hooverstack.com`.

A soft launch (sharing to a few friends for feedback) precedes any public / LinkedIn announcement.

---

## 14. Implementation ordering (preview — full plan TBD)

Rough sequencing for the writing-plans step to flesh out:

1. Scaffold Astro project with TS, Tailwind v4, tokens, fonts, base layout.
2. Build homepage shell: nav, hero, footer (no animations yet).
3. Build `src/data/experience.ts` with the five entries.
4. Build Experience scroller + card, wire to data.
5. Build Notes content collection + schema + scroller + card (empty state).
6. Build `/about` page (MDX-backed) and `/notes` index page.
7. Layer in animations: cursor trail, typewriter, scroll reveal, nav blur, accent dot breathing.
8. Build terminal easter egg.
9. Seed content: finalize hero statement, finalize experience highlights, write `/about` narrative, draft 3 LinkedIn teaser notes if any exist.
10. SEO, OG images, sitemap, robots.
11. Set up Plausible.
12. Deploy to Vercel, wire domain, configure `timhoover.dev` redirect, set up email forwarding.
13. Lighthouse pass + reduced-motion audit + cross-browser check.
14. Soft launch.

---

## References

- Primary inspiration: <https://edtsue.com>
- Previous site: <https://timhoover.dev>
- LinkedIn: <https://www.linkedin.com/in/tim-hoover/>
