# hooverstack.com Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship hooverstack.com — Tim Hoover's personal brand site — per the approved design spec at `docs/superpowers/specs/2026-04-22-hooverstack-design.md`. Homepage leads with an experience timeline; `/about` carries the long-form story; `/notes` hosts LinkedIn-teaser cards. Miami Vice palette, Clash Display + DM Sans, vanilla-TS animations, a React terminal easter egg, deploy on Vercel.

**Architecture:** Astro 5 is the shell — all pages are static HTML. Small animations (cursor trail, typewriter, scroll reveal, nav blur) are vanilla TypeScript loaded from the base layout. React is loaded **only** when the terminal easter egg is triggered (press `~`), so the homepage bundle stays under ~15KB JS. Content model: experience lives as typed data in `src/data/experience.ts`, `/about` is an MDX page, notes are a Zod-validated Astro content collection (empty at launch). Styling uses CSS custom properties in `src/styles/tokens.css` as the source of truth; Tailwind v4 maps through them via `@theme`.

**Tech Stack:**
- Astro 5 (`@astrojs/react@^4`, `@astrojs/mdx@^4`, `@astrojs/sitemap@^3`)
- React 18 + TypeScript 5 (terminal island only)
- Tailwind v4
- Vitest + happy-dom + @testing-library/react for unit tests
- Vercel hosting
- Plausible analytics
- Cloudflare for DNS / email routing / timhoover.dev redirect

**Conventions:**
- All file and folder names use **kebab-case**, including React component files. Exported identifiers inside files remain PascalCase for React components.
- pnpm as the package manager. Node 20+.
- Commit after every task (and after meaningful steps). Never skip hooks.
- TDD where behavior exists to test (animation modules, terminal commands, terminal UI). For pure composition / layout / config, use build + visual verification.

---

## File Structure

Files created by this plan, grouped by responsibility:

```
hooverstack/
├── .nvmrc                                 # Node 20
├── .prettierrc.json                       # formatting
├── astro.config.mjs                       # Astro + integrations
├── tailwind.config.ts                     # tailwind + theme
├── tsconfig.json                          # TS config
├── vitest.config.ts                       # test runner
├── vitest.setup.ts                        # RTL globals
├── package.json
├── pnpm-lock.yaml
├── README.md                              # (exists from brainstorming commit)
├── public/
│   ├── favicon.svg                        # ~hoover-stack cursor logo
│   ├── fonts/                             # self-hosted Clash Display + DM Sans
│   ├── og/
│   │   ├── home.png
│   │   ├── about.png
│   │   └── notes.png
│   ├── resume.pdf                         # optional; stub for terminal `open cv`
│   └── robots.txt
├── src/
│   ├── data/
│   │   ├── experience.ts                  # typed experience array
│   │   └── experience.test.ts
│   ├── content/
│   │   ├── config.ts                      # notes collection schema
│   │   └── notes/                         # empty at launch
│   ├── styles/
│   │   ├── tokens.css                     # CSS custom properties
│   │   └── global.css
│   ├── layouts/
│   │   └── base-layout.astro
│   ├── components/
│   │   ├── nav.astro
│   │   ├── hero.astro
│   │   ├── experience-scroller.astro
│   │   ├── experience-card.astro
│   │   ├── notes-scroller.astro
│   │   ├── note-card.astro
│   │   ├── footer.astro
│   │   ├── terminal.tsx                   # React, lazy
│   │   └── ui/
│   │       ├── button.astro
│   │       └── tag.astro
│   ├── lib/
│   │   ├── cursor-trail.ts
│   │   ├── cursor-trail.test.ts
│   │   ├── typewriter.ts
│   │   ├── typewriter.test.ts
│   │   ├── scroll-reveal.ts
│   │   ├── scroll-reveal.test.ts
│   │   ├── nav-blur.ts
│   │   ├── nav-blur.test.ts
│   │   ├── terminal-trigger.ts
│   │   └── terminal/
│   │       ├── types.ts
│   │       ├── commands.ts
│   │       └── commands.test.ts
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.mdx
│   │   └── notes/
│   │       └── index.astro
│   └── env.d.ts
└── tests/
    └── components/
        └── terminal.test.tsx              # RTL tests for terminal UI
```

---

## Task list

1. Scaffold Astro + TypeScript + React + MDX
2. Install Tailwind v4 + CSS tokens
3. Testing infrastructure (Vitest + happy-dom + RTL)
4. Self-host fonts (Clash Display + DM Sans)
5. Base layout + meta + global styles
6. Experience data + type + test
7. Notes content collection schema
8. UI primitives (button, tag)
9. Nav component
10. Footer component
11. Hero component
12. Experience card component
13. Experience scroller
14. Note card + Notes scroller (with empty state)
15. Homepage composition
16. `/about` page (MDX)
17. `/notes` index page
18. Cursor trail module (TDD)
19. Typewriter module (TDD)
20. Scroll reveal module (TDD)
21. Nav blur module (TDD)
22. Wire animations into base layout
23. Terminal commands module (TDD)
24. Terminal React component (RTL)
25. Terminal trigger (lazy import)
26. SEO: sitemap, robots, OG images, favicon
27. Plausible analytics
28. Prepare for Vercel deploy (config, env)
29. Deploy + custom domain + timhoover.dev redirect
30. Email forwarding via Cloudflare
31. Lighthouse + reduced-motion + cross-browser audit
32. Soft launch

---

## Task 1: Scaffold Astro + TypeScript + React + MDX

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/.nvmrc`
- Create: `/Users/timothyhoover/development/hooverstack/astro.config.mjs`
- Create: `/Users/timothyhoover/development/hooverstack/tsconfig.json`
- Create: `/Users/timothyhoover/development/hooverstack/package.json`
- Create: `/Users/timothyhoover/development/hooverstack/src/env.d.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/pages/index.astro` (placeholder)

- [ ] **Step 1: Set Node version**

Create `.nvmrc`:
```
20
```

- [ ] **Step 2: Initialize package.json**

Run from project root:
```bash
cd /Users/timothyhoover/development/hooverstack
pnpm init
```

Then replace `package.json` with:
```json
{
  "name": "hooverstack",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "astro dev",
    "start": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "astro": "astro",
    "test": "vitest run",
    "test:watch": "vitest",
    "typecheck": "astro check && tsc --noEmit"
  }
}
```

- [ ] **Step 3: Install Astro + integrations**

Pin explicit versions to avoid peer-dep drift — `pnpm add` resolves to latest by default, which causes conflicts (TypeScript 6, `@types/react` 19) that Astro's older peer constraints don't accept.

Run:
```bash
pnpm add astro@^5 @astrojs/react@^4 @astrojs/mdx@^4 @astrojs/sitemap@^3 @astrojs/check@^0.9 typescript@^5
pnpm add react@^18 react-dom@^18
pnpm add -D @types/react@^18 @types/react-dom@^18
```

- [ ] **Step 4: Create astro.config.mjs**

```js
// astro.config.mjs
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://hooverstack.com',
  integrations: [react(), mdx(), sitemap()],
  prefetch: true,
  trailingSlash: 'never',
});
```

- [ ] **Step 5: Create tsconfig.json**

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "react",
    "baseUrl": ".",
    "paths": {
      "~/*": ["src/*"]
    }
  },
  "include": ["src", "astro.config.mjs", "vitest.config.ts", "vitest.setup.ts"],
  "exclude": ["dist", ".astro", "node_modules"]
}
```

- [ ] **Step 6: Create src/env.d.ts**

```ts
/// <reference path="../.astro/types.d.ts" />
```

- [ ] **Step 7: Create placeholder homepage so dev server boots**

`src/pages/index.astro`:
```astro
---
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>hooverstack.com</title>
  </head>
  <body>
    <h1>hooverstack.com — under construction</h1>
  </body>
</html>
```

- [ ] **Step 8: Verify dev server boots**

Run:
```bash
pnpm dev
```

Expected: terminal prints `Local: http://localhost:4321/` with no errors. Open in browser and confirm the placeholder renders. Kill with Ctrl-C.

- [ ] **Step 9: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add .nvmrc package.json pnpm-lock.yaml astro.config.mjs tsconfig.json src/
git -C /Users/timothyhoover/development/hooverstack commit -m "chore: scaffold astro + typescript + react + mdx"
```

---

## Task 2: Install Tailwind v4 + CSS tokens skeleton

**Files:**
- Modify: `/Users/timothyhoover/development/hooverstack/astro.config.mjs`
- Create: `/Users/timothyhoover/development/hooverstack/src/styles/tokens.css`
- Create: `/Users/timothyhoover/development/hooverstack/src/styles/global.css`

- [ ] **Step 1: Install Tailwind v4 Vite plugin**

```bash
pnpm add -D tailwindcss@^4 @tailwindcss/vite
```

- [ ] **Step 2: Register Tailwind as a Vite plugin in astro.config.mjs**

Replace `astro.config.mjs` with:
```js
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://hooverstack.com',
  integrations: [react(), mdx(), sitemap()],
  vite: { plugins: [tailwindcss()] },
  prefetch: true,
  trailingSlash: 'never',
});
```

- [ ] **Step 3: Create tokens.css with the Miami Vice palette**

`src/styles/tokens.css`:
```css
/* hooverstack design tokens — single source of truth */
:root {
  /* palette */
  --bg:            #0a0b10;
  --bg-2:          #121218;
  --bg-card:       #17171f;
  --text:          #f2f2ee;
  --muted:         #878192;
  --muted-2:       #555560;
  --accent-hot:    #ff3d8a;
  --accent-cool:   #5ef2ff;
  --border:        rgba(255, 255, 255, 0.07);
  --border-hi:     rgba(255, 255, 255, 0.14);

  /* typography */
  --font-display:  'Clash Display', 'Inter', system-ui, sans-serif;
  --font-body:     'DM Sans', system-ui, sans-serif;

  /* layout */
  --max-w:         1200px;
  --gutter:        clamp(24px, 5vw, 80px);
  --radius:        10px;
  --radius-lg:     16px;

  /* motion */
  --ease:          cubic-bezier(0.22, 0.61, 0.36, 1);
  --dur-fast:      0.2s;
  --dur-med:       0.28s;
  --dur-slow:      0.75s;
}
```

- [ ] **Step 4: Create global.css that imports tokens and wires Tailwind**

`src/styles/global.css`:
```css
@import "./tokens.css";
@import "tailwindcss";

@theme {
  --color-bg: var(--bg);
  --color-bg-2: var(--bg-2);
  --color-card: var(--bg-card);
  --color-text: var(--text);
  --color-muted: var(--muted);
  --color-muted-2: var(--muted-2);
  --color-hot: var(--accent-hot);
  --color-cool: var(--accent-cool);
  --color-border: var(--border);
  --color-border-hi: var(--border-hi);
  --font-display: var(--font-display);
  --font-body: var(--font-body);
  --radius-site: var(--radius);
  --radius-site-lg: var(--radius-lg);
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 16px;
  line-height: 1.6;
  -webkit-font-smoothing: antialiased;
  overflow-x: hidden;
}
a { color: inherit; text-decoration: none; }
img { display: block; max-width: 100%; }

:focus-visible {
  outline: 2px solid var(--accent-hot);
  outline-offset: 2px;
  border-radius: 2px;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 5: Verify Tailwind utility works**

Temporarily edit `src/pages/index.astro` to test:
```astro
---
import '~/styles/global.css';
---
<!doctype html>
<html lang="en">
  <head><meta charset="UTF-8" /><title>hooverstack.com</title></head>
  <body>
    <h1 class="text-hot font-display">Tailwind works</h1>
  </body>
</html>
```

Run `pnpm dev`, open the page. Expected: "Tailwind works" renders in magenta (`#ff3d8a`) on near-black background using Clash Display fallback (system sans until Task 4 adds the real font). Kill dev server.

- [ ] **Step 6: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "chore: tailwind v4 + miami vice tokens"
```

---

## Task 3: Testing infrastructure (Vitest + happy-dom + RTL)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/vitest.config.ts`
- Create: `/Users/timothyhoover/development/hooverstack/vitest.setup.ts`
- Modify: `/Users/timothyhoover/development/hooverstack/tsconfig.json`

- [ ] **Step 1: Install Vitest and testing libraries**

```bash
pnpm add -D vitest @vitest/ui happy-dom @testing-library/react @testing-library/dom @testing-library/jest-dom @testing-library/user-event
```

- [ ] **Step 2: Create vitest.config.ts**

```ts
import { getViteConfig } from 'astro/config';

export default getViteConfig({
  test: {
    environment: 'happy-dom',
    setupFiles: ['./vitest.setup.ts'],
    globals: false,
    include: ['src/**/*.test.{ts,tsx}', 'tests/**/*.test.{ts,tsx}'],
  },
});
```

- [ ] **Step 3: Create vitest.setup.ts**

```ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 4: Add vitest setup to tsconfig includes**

Confirm `tsconfig.json` "include" contains `vitest.config.ts` and `vitest.setup.ts` (already added in Task 1 step 5). If not, update.

- [ ] **Step 5: Smoke-test the runner**

Create a throwaway test at `src/lib/smoke.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
describe('smoke', () => {
  it('arithmetic works', () => {
    expect(2 + 2).toBe(4);
  });
});
```

Run:
```bash
pnpm test
```

Expected: `1 passed`. Delete `src/lib/smoke.test.ts`.

- [ ] **Step 6: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "chore: vitest + happy-dom + rtl test infra"
```

---

## Task 4: Self-host fonts (Clash Display + DM Sans)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/public/fonts/clash-display-700.woff2`
- Create: `/Users/timothyhoover/development/hooverstack/public/fonts/clash-display-900.woff2`
- Create: `/Users/timothyhoover/development/hooverstack/public/fonts/dm-sans-300.woff2`
- Create: `/Users/timothyhoover/development/hooverstack/public/fonts/dm-sans-400.woff2`
- Create: `/Users/timothyhoover/development/hooverstack/public/fonts/dm-sans-500.woff2`
- Create: `/Users/timothyhoover/development/hooverstack/public/fonts/dm-sans-300-italic.woff2`
- Modify: `/Users/timothyhoover/development/hooverstack/src/styles/global.css`

- [ ] **Step 1: Download Clash Display**

Manual action: visit https://www.fontshare.com/fonts/clash-display — download the family, unzip, and copy **only the woff2 files for weights 700 and 900** into `public/fonts/` with the exact names:
- `clash-display-700.woff2`
- `clash-display-900.woff2`

Note: if Fontshare ships a single variable `.woff2`, use it for both weights — update the CSS in Step 3 accordingly (one `@font-face` with `font-weight: 700 900`).

- [ ] **Step 2: Download DM Sans from google-webfonts-helper**

Visit https://gwfh.mranftl.com/fonts/dm-sans?subsets=latin — select weights 300, 400, 500 and italic 300, **woff2** only, copy files to `public/fonts/`. Rename them to:
- `dm-sans-300.woff2`
- `dm-sans-400.woff2`
- `dm-sans-500.woff2`
- `dm-sans-300-italic.woff2`

- [ ] **Step 3: Add @font-face declarations to global.css**

Prepend to `src/styles/global.css` (before the `@import "./tokens.css";`):

```css
@font-face {
  font-family: 'Clash Display';
  src: url('/fonts/clash-display-700.woff2') format('woff2');
  font-weight: 700;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'Clash Display';
  src: url('/fonts/clash-display-900.woff2') format('woff2');
  font-weight: 900;
  font-style: normal;
  font-display: swap;
}

@font-face {
  font-family: 'DM Sans';
  src: url('/fonts/dm-sans-300.woff2') format('woff2');
  font-weight: 300;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'DM Sans';
  src: url('/fonts/dm-sans-400.woff2') format('woff2');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'DM Sans';
  src: url('/fonts/dm-sans-500.woff2') format('woff2');
  font-weight: 500;
  font-style: normal;
  font-display: swap;
}
@font-face {
  font-family: 'DM Sans';
  src: url('/fonts/dm-sans-300-italic.woff2') format('woff2');
  font-weight: 300;
  font-style: italic;
  font-display: swap;
}
```

- [ ] **Step 4: Verify fonts load**

Run `pnpm dev`, open the page, confirm body text renders in DM Sans. Use DevTools → Network → Fonts to confirm both font families loaded without 404. Kill dev server.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "chore: self-host clash display + dm sans"
```

---

## Task 5: Base layout + meta + global styles

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/layouts/base-layout.astro`

- [ ] **Step 1: Create base-layout.astro**

```astro
---
import '~/styles/global.css';

export interface Props {
  title: string;
  description: string;
  ogImage?: string;
  path?: string;
}

const {
  title,
  description,
  ogImage = '/og/home.png',
  path = '',
} = Astro.props;

const canonical = new URL(path, Astro.site ?? 'https://hooverstack.com').toString();
const ogImageUrl = new URL(ogImage, Astro.site ?? 'https://hooverstack.com').toString();
---
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="description" content={description} />
    <meta name="robots" content="index, follow" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />

    <link rel="canonical" href={canonical} />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />

    <link rel="preload" as="font" type="font/woff2" href="/fonts/clash-display-900.woff2" crossorigin />
    <link rel="preload" as="font" type="font/woff2" href="/fonts/dm-sans-400.woff2" crossorigin />

    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={ogImageUrl} />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={ogImageUrl} />

    <title>{title}</title>
  </head>
  <body>
    <slot />
  </body>
</html>
```

- [ ] **Step 2: Update index.astro to use base-layout**

Replace `src/pages/index.astro`:
```astro
---
import BaseLayout from '~/layouts/base-layout.astro';
---
<BaseLayout
  title="Tim Hoover — hooverstack.com"
  description="Engineering leader shipping AI-native software. Engineering Manager at DoorLoop. Based in Miami Beach."
  path="/"
>
  <main class="p-8">
    <h1 class="font-display text-5xl">hooverstack.com</h1>
    <p class="mt-2 text-muted">Base layout is wired. Next: nav, hero, sections.</p>
  </main>
</BaseLayout>
```

- [ ] **Step 3: Verify meta + fonts**

Run `pnpm dev`, open the page. View source — confirm `<title>`, OG tags, canonical link, preloads all render. Heading should be in Clash Display 900.

- [ ] **Step 4: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: base layout with meta, og, preloads"
```

---

## Task 6: Experience data + type + test

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/data/experience.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/data/experience.test.ts`

- [ ] **Step 1: Write the failing test**

`src/data/experience.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { experience, type Experience } from './experience';

describe('experience data', () => {
  it('has at least four entries', () => {
    expect(experience.length).toBeGreaterThanOrEqual(4);
  });

  it('has exactly one current entry', () => {
    const current = experience.filter((e) => e.current);
    expect(current).toHaveLength(1);
  });

  it('the most recent entry is at index 0 and marked current', () => {
    expect(experience[0].current).toBe(true);
    expect(experience[0].company).toBe('DoorLoop');
  });

  it('each entry has non-empty company, role, start, end, location', () => {
    for (const entry of experience) {
      expect(entry.company).toBeTruthy();
      expect(entry.role).toBeTruthy();
      expect(entry.start).toBeTruthy();
      expect(entry.end).toBeTruthy();
      expect(entry.location).toBeTruthy();
    }
  });

  it('each entry has at least one highlight', () => {
    for (const entry of experience) {
      expect(entry.highlights.length).toBeGreaterThan(0);
    }
  });

  it('only the current entry has end === "present"', () => {
    const presents = experience.filter((e) => e.end === 'present');
    expect(presents).toHaveLength(1);
    expect(presents[0].current).toBe(true);
  });

  it('types enforce the shape', () => {
    const sample: Experience = {
      company: 'Test',
      role: 'Tester',
      start: '2020',
      end: '2021',
      location: 'Nowhere',
      highlights: ['one'],
      tags: [],
    };
    expect(sample.company).toBe('Test');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
pnpm test src/data/experience.test.ts
```

Expected: FAIL — `Cannot find module './experience'`.

- [ ] **Step 3: Implement experience.ts**

`src/data/experience.ts`:
```ts
export type Talk = {
  title: string;
  event: string;
  year: string;
  url?: string;
};

export type Experience = {
  company: string;
  role: string;
  start: string;
  end: string | 'present';
  location: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
  talks?: Talk[];
};

export const experience: Experience[] = [
  {
    company: 'DoorLoop',
    role: 'Engineering Manager',
    start: 'May 2023',
    end: 'present',
    location: 'Miami Beach',
    current: true,
    highlights: [
      'Building AI-powered financial reporting products.',
      'Established AI-first team collaboration workflows for the engineering org.',
      "Part of the team behind DoorLoop's Series B ($100M, 2024).",
    ],
    tags: ['AI', 'product', 'engineering leadership'],
    talks: [
      {
        title: 'Optimizing Web Performance with Angular',
        event: 'DevFest Miami',
        year: '2024',
      },
    ],
  },
  {
    company: 'Porter',
    role: 'Software Engineer',
    start: 'Sep 2021',
    end: '2023',
    location: 'Miami Beach',
    highlights: [
      'Built product and engineering on Porter — the multi-vendor ordering platform (QR-code digital ordering for food halls, breweries, festivals, food trucks, and venues).',
      'Platform now serves 300,000+ active users.',
    ],
    tags: ['full-stack', 'product', 'marketplace'],
  },
  {
    company: 'Freelance',
    role: 'Software Engineer',
    start: '2018',
    end: '2021',
    location: 'Madrid',
    highlights: ['Built custom websites for real estate companies.'],
    tags: ['full-stack', 'consulting'],
  },
  {
    company: 'Before software',
    role: '',
    start: '2011',
    end: '2017',
    location: 'London · Liverpool',
    highlights: [
      'Audio Engineer / Producer at Universal Music / Decca Records (2014 – 2017).',
      'BA, Liverpool John Moores University (2011 – 2014).',
      'Pivoted to software engineering in 2018.',
    ],
    tags: [],
  },
];
```

- [ ] **Step 4: Run test to verify pass**

```bash
pnpm test src/data/experience.test.ts
```

Expected: all 7 tests pass.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: experience data model + content"
```

---

## Task 7: Notes content collection schema

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/content/config.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/content/notes/.gitkeep`

- [ ] **Step 1: Install zod (peer dep for Astro collections)**

```bash
pnpm add zod
```

- [ ] **Step 2: Create notes collection schema**

`src/content/config.ts`:
```ts
import { defineCollection, z } from 'astro:content';

const notes = defineCollection({
  type: 'data',
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'date must be YYYY-MM-DD'),
    linkedin_url: z.string().url(),
    cover_image: z.string().optional(),
    tags: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { notes };
```

- [ ] **Step 3: Keep notes directory in git**

```bash
touch /Users/timothyhoover/development/hooverstack/src/content/notes/.gitkeep
```

- [ ] **Step 4: Verify build doesn't complain**

```bash
pnpm build
```

Expected: build completes successfully (no notes exist yet, collection is empty, no errors).

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: notes content collection schema"
```

---

## Task 8: UI primitives (button, tag)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/ui/button.astro`
- Create: `/Users/timothyhoover/development/hooverstack/src/components/ui/tag.astro`

- [ ] **Step 1: Create button component**

`src/components/ui/button.astro`:
```astro
---
export interface Props {
  href?: string;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  class?: string;
}
const {
  href,
  variant = 'primary',
  external = false,
  class: className = '',
} = Astro.props;
const Tag = href ? 'a' : 'button';
const colorClass =
  variant === 'primary'
    ? 'text-cool border-cool hover:bg-cool/10'
    : 'text-hot border-hot hover:bg-hot/10';
---
<Tag
  href={href}
  class:list={[
    'inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium tracking-wide',
    'transition-colors duration-[var(--dur-fast)]',
    colorClass,
    className,
  ]}
  target={external ? '_blank' : undefined}
  rel={external ? 'noopener noreferrer' : undefined}
>
  <slot />
</Tag>
```

- [ ] **Step 2: Create tag component**

`src/components/ui/tag.astro`:
```astro
---
export interface Props {
  label: string;
}
const { label } = Astro.props;
---
<span class="inline-block text-[10.5px] uppercase tracking-[0.14em] text-muted border border-border px-2 py-[2px] rounded">
  {label}
</span>
```

- [ ] **Step 3: Build to verify no type errors**

```bash
pnpm astro check
```

Expected: 0 errors.

- [ ] **Step 4: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: ui primitives — button, tag"
```

---

## Task 9: Nav component

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/nav.astro`

- [ ] **Step 1: Create nav**

`src/components/nav.astro`:
```astro
---
const links = [
  { href: '/about', label: 'About' },
  { href: '/notes', label: 'Notes' },
  { href: 'https://www.linkedin.com/in/tim-hoover/', label: 'LinkedIn ↗', external: true, accent: 'cool' as const },
];
---
<nav
  id="site-nav"
  class="fixed top-0 left-0 right-0 z-50 border-b border-transparent transition-colors duration-[var(--dur-med)]"
>
  <div
    class="max-w-[var(--max-w)] mx-auto px-[var(--gutter)] h-14 flex items-center justify-between"
  >
    <a href="/" class="font-display font-bold text-[0.95rem] tracking-[-0.02em]">
      Hoover<span class="opacity-50">/</span>Stack
    </a>
    <ul class="flex items-center gap-7 list-none m-0 p-0">
      {links.map((link) => (
        <li>
          <a
            href={link.href}
            class:list={[
              'text-[0.8rem] font-medium tracking-wide transition-colors duration-[var(--dur-fast)]',
              link.accent === 'cool' ? 'text-cool hover:opacity-75' : 'text-muted hover:text-text',
            ]}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
          >
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  </div>
</nav>

<style>
  #site-nav.blurred {
    background: rgba(10, 11, 16, 0.92);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border-bottom-color: var(--border);
  }
</style>
```

- [ ] **Step 2: Drop it into the homepage to preview**

Update `src/pages/index.astro`:
```astro
---
import BaseLayout from '~/layouts/base-layout.astro';
import Nav from '~/components/nav.astro';
---
<BaseLayout
  title="Tim Hoover — hooverstack.com"
  description="Engineering leader shipping AI-native software. Engineering Manager at DoorLoop. Based in Miami Beach."
  path="/"
>
  <Nav />
  <main class="pt-20 p-8">
    <h1 class="font-display text-5xl">hooverstack.com</h1>
  </main>
</BaseLayout>
```

Run `pnpm dev`, verify nav renders top-right with LinkedIn in cyan. Kill dev server.

- [ ] **Step 3: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: nav component"
```

---

## Task 10: Footer component

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/footer.astro`

- [ ] **Step 1: Create footer**

`src/components/footer.astro`:
```astro
---
const year = new Date().getFullYear();
---
<footer class="mt-32 border-t border-border">
  <div class="max-w-[var(--max-w)] mx-auto px-[var(--gutter)] py-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-muted">
    <div class="flex items-center gap-5">
      <a href="mailto:tim@hooverstack.com" class="hover:text-text transition-colors">Say hello — tim@hooverstack.com</a>
      <a href="https://www.linkedin.com/in/tim-hoover/" target="_blank" rel="noopener noreferrer" class="text-cool hover:opacity-75 transition-opacity">LinkedIn ↗</a>
    </div>
    <div class="flex items-center gap-5">
      <span>Built with Astro · v1.0</span>
      <span>© {year} Tim Hoover</span>
    </div>
  </div>
</footer>
```

- [ ] **Step 2: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: footer component"
```

---

## Task 11: Hero component

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/hero.astro`

- [ ] **Step 1: Create hero**

`src/components/hero.astro`:
```astro
---
import Button from '~/components/ui/button.astro';
---
<section id="hero" class="relative min-h-[100svh] flex items-end">
  <div class="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
    <span class="dot dot-a"></span>
    <span class="dot dot-b"></span>
  </div>

  <div class="relative max-w-[var(--max-w)] mx-auto w-full px-[var(--gutter)] pt-32 pb-20">
    <div class="text-[11px] font-medium tracking-[0.18em] uppercase text-hot mb-7">
      MIAMI BEACH · EN / ES
    </div>

    <h1 class="hero-name font-display">Tim<br />Hoover<span class="dot-period">.</span></h1>

    <div class="mt-12 grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
      <div class="max-w-[560px]">
        <p class="text-[18px] font-medium text-text" data-typewriter>
          Engineering leader shipping AI-native software.
        </p>
        <p class="mt-3 text-[14px] text-muted leading-[1.55]">
          Engineering Manager at DoorLoop, leading AI financial reporting and AI-first team collaboration.
          Previously engineering at Porter. Miami Beach, EN / ES.
        </p>
      </div>
      <div>
        <Button href="#experience" variant="primary">Read the story ↓</Button>
      </div>
    </div>
  </div>
</section>

<style>
  .hero-name {
    font-size: clamp(72px, 13vw, 180px);
    font-weight: 900;
    line-height: 0.88;
    letter-spacing: -0.04em;
    margin-left: -0.04em;
    background: linear-gradient(120deg, #ffffff 0%, #ffffff 40%, var(--accent-cool) 75%, var(--accent-hot) 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .dot-period {
    -webkit-text-fill-color: var(--accent-hot);
    color: var(--accent-hot);
  }
  .dot {
    position: absolute;
    border-radius: 50%;
    filter: blur(0.5px);
    animation: breathe 2.6s var(--ease) infinite;
  }
  .dot-a {
    width: 10px; height: 10px;
    background: var(--accent-hot);
    box-shadow: 0 0 20px var(--accent-hot);
    top: 48%; left: 58%;
    animation-delay: 0s;
  }
  .dot-b {
    width: 8px; height: 8px;
    background: var(--accent-cool);
    box-shadow: 0 0 16px var(--accent-cool);
    bottom: 32%; right: 36%;
    animation-delay: 1.3s;
  }
  @keyframes breathe {
    0%, 100% { opacity: 0.6; transform: scale(1); }
    50%      { opacity: 1;   transform: scale(1.15); }
  }
  @media (prefers-reduced-motion: reduce) {
    .dot { animation: none; opacity: 0.85; }
  }
</style>
```

- [ ] **Step 2: Wire hero into homepage**

Update `src/pages/index.astro`:
```astro
---
import BaseLayout from '~/layouts/base-layout.astro';
import Nav from '~/components/nav.astro';
import Hero from '~/components/hero.astro';
import Footer from '~/components/footer.astro';
---
<BaseLayout
  title="Tim Hoover — hooverstack.com"
  description="Engineering leader shipping AI-native software. Engineering Manager at DoorLoop. Based in Miami Beach."
  path="/"
>
  <Nav />
  <main>
    <Hero />
  </main>
  <Footer />
</BaseLayout>
```

- [ ] **Step 3: Visual check**

Run `pnpm dev`. Expected:
- Nav pinned top-right
- Massive "Tim Hoover." gradient name anchored low-left
- Eyebrow "MIAMI BEACH · EN / ES" above the name
- Statement + sub copy below
- Cyan "Read the story ↓" button right side
- Two pulsing accent dots in the space

Kill dev server.

- [ ] **Step 4: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: hero component"
```

---

## Task 12: Experience card component

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/experience-card.astro`

- [ ] **Step 1: Create experience card**

`src/components/experience-card.astro`:
```astro
---
import Tag from '~/components/ui/tag.astro';
import type { Experience } from '~/data/experience';

export interface Props {
  entry: Experience;
}
const { entry } = Astro.props;
const dateRange = entry.end === 'present'
  ? `${entry.start} — present`
  : `${entry.start} — ${entry.end}`;
---
<article class="experience-card">
  <header class="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-muted">
    <span>{dateRange}</span>
    {entry.current && (
      <span class="flex items-center gap-2 text-hot">
        <span class="h-[7px] w-[7px] rounded-full bg-hot shadow-[0_0_10px_var(--accent-hot)]"></span>
        Current
      </span>
    )}
  </header>

  <h3 class="mt-5 font-display text-[28px] leading-tight tracking-[-0.02em]">{entry.company}</h3>
  {entry.role && <p class="mt-1 font-medium text-[14px] text-muted">{entry.role}</p>}

  <ul class="mt-5 space-y-2 text-[14px] leading-[1.55]">
    {entry.highlights.map((h) => (
      <li class="flex gap-2">
        <span aria-hidden="true" class="text-hot">—</span>
        <span>{h}</span>
      </li>
    ))}
  </ul>

  {entry.talks && entry.talks.length > 0 && (
    <div class="mt-5 pt-4 border-t border-border">
      <div class="text-[10.5px] uppercase tracking-[0.14em] text-muted-2">Speaking</div>
      <ul class="mt-2 space-y-1 text-[13px]">
        {entry.talks.map((t) => (
          <li>
            <em>{t.title}</em> — {t.event} {t.year}
          </li>
        ))}
      </ul>
    </div>
  )}

  <footer class="mt-6 flex flex-wrap items-center gap-2 text-[11px] text-muted">
    <span class="mr-1">{entry.location}</span>
    {entry.tags.map((tag) => <Tag label={tag} />)}
  </footer>
</article>

<style>
  .experience-card {
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 24px 26px;
    min-width: 380px;
    max-width: 420px;
    height: auto;
    display: flex;
    flex-direction: column;
    transition: border-color var(--dur-med) var(--ease), transform var(--dur-med) var(--ease);
  }
  .experience-card:hover {
    border-color: var(--border-hi);
    transform: translateY(-2px);
  }
</style>
```

- [ ] **Step 2: Verify type check passes**

```bash
pnpm astro check
```

Expected: 0 errors.

- [ ] **Step 3: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: experience card component"
```

---

## Task 13: Experience scroller

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/experience-scroller.astro`

- [ ] **Step 1: Create the scroller section**

`src/components/experience-scroller.astro`:
```astro
---
import ExperienceCard from '~/components/experience-card.astro';
import { experience } from '~/data/experience';
---
<section id="experience" class="py-24">
  <div class="max-w-[var(--max-w)] mx-auto px-[var(--gutter)]">
    <header class="flex items-end justify-between mb-10">
      <h2 class="font-display font-bold text-[clamp(28px,3.2vw,44px)] tracking-[-0.02em]">
        Experience
      </h2>
      <a href="/about" class="text-[13px] text-muted hover:text-text transition-colors">
        Full story →
      </a>
    </header>
  </div>

  <div class="scroller" aria-label="Experience timeline">
    <div class="scroller-track">
      {experience.map((entry) => <ExperienceCard entry={entry} />)}
      <div class="scroller-end">
        <a href="/about" class="text-cool hover:opacity-75 transition-opacity text-[14px] font-medium">
          Full story →
        </a>
      </div>
    </div>
  </div>
</section>

<style>
  .scroller {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x proximity;
    padding-bottom: 8px;
    scrollbar-width: thin;
    scrollbar-color: var(--border-hi) transparent;
  }
  .scroller::-webkit-scrollbar { height: 8px; }
  .scroller::-webkit-scrollbar-thumb { background: var(--border-hi); border-radius: 4px; }

  .scroller-track {
    display: flex;
    gap: 20px;
    padding: 0 var(--gutter);
    width: max-content;
  }

  .scroller-track > :global(.experience-card) {
    scroll-snap-align: start;
  }

  .scroller-end {
    display: flex;
    align-items: center;
    min-width: 160px;
    padding-right: 40px;
  }
</style>
```

- [ ] **Step 2: Wire into homepage**

Update `src/pages/index.astro` to include the scroller:
```astro
---
import BaseLayout from '~/layouts/base-layout.astro';
import Nav from '~/components/nav.astro';
import Hero from '~/components/hero.astro';
import ExperienceScroller from '~/components/experience-scroller.astro';
import Footer from '~/components/footer.astro';
---
<BaseLayout
  title="Tim Hoover — hooverstack.com"
  description="Engineering leader shipping AI-native software. Engineering Manager at DoorLoop. Based in Miami Beach."
  path="/"
>
  <Nav />
  <main>
    <Hero />
    <ExperienceScroller />
  </main>
  <Footer />
</BaseLayout>
```

- [ ] **Step 3: Visual check**

Run `pnpm dev`. Scroll past hero — should see "Experience" heading, then 4 cards in a horizontal scroller (DoorLoop, Porter, Freelance, Before software), plus a "Full story →" link at the end of the scroll track.

- [ ] **Step 4: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: experience scroller section"
```

---

## Task 14: Note card + Notes scroller (with empty state)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/note-card.astro`
- Create: `/Users/timothyhoover/development/hooverstack/src/components/notes-scroller.astro`

- [ ] **Step 1: Create note card**

`src/components/note-card.astro`:
```astro
---
export interface Props {
  title: string;
  summary: string;
  date: string;
  linkedin_url: string;
  cover_image?: string;
}
const { title, summary, date, linkedin_url, cover_image } = Astro.props;
const displayDate = new Date(date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
---
<a
  href={linkedin_url}
  target="_blank"
  rel="noopener noreferrer"
  class="note-card"
>
  {cover_image && (
    <div class="note-cover">
      <img src={cover_image} alt="" loading="lazy" />
    </div>
  )}
  <div class="note-body">
    <div class="text-[10.5px] uppercase tracking-[0.14em] text-muted-2">{displayDate}</div>
    <h3 class="font-display text-[20px] leading-tight tracking-[-0.015em] mt-1">{title}</h3>
    <p class="mt-2 text-[13.5px] leading-[1.55] text-muted">{summary}</p>
    <span class="inline-block mt-4 text-[12px] text-cool">Read on LinkedIn →</span>
  </div>
</a>

<style>
  .note-card {
    display: flex;
    flex-direction: column;
    min-width: 320px;
    max-width: 360px;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    overflow: hidden;
    transition: border-color var(--dur-med) var(--ease), transform var(--dur-med) var(--ease);
  }
  .note-card:hover {
    border-color: var(--border-hi);
    transform: translateY(-2px);
  }
  .note-cover {
    aspect-ratio: 16 / 9;
    background: var(--bg-2);
  }
  .note-cover img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .note-body {
    padding: 18px 20px 20px;
  }
</style>
```

- [ ] **Step 2: Create notes scroller with empty state**

`src/components/notes-scroller.astro`:
```astro
---
import { getCollection } from 'astro:content';
import NoteCard from '~/components/note-card.astro';

const allNotes = await getCollection('notes');
const latest = allNotes
  .sort((a, b) => b.data.date.localeCompare(a.data.date))
  .slice(0, 6);
---
<section id="notes" class="py-24 border-t border-border">
  <div class="max-w-[var(--max-w)] mx-auto px-[var(--gutter)]">
    <header class="flex items-end justify-between mb-10">
      <h2 class="font-display font-bold text-[clamp(28px,3.2vw,44px)] tracking-[-0.02em]">
        Notes
      </h2>
      <a href="/notes" class="text-[13px] text-muted hover:text-text transition-colors">
        All notes →
      </a>
    </header>
  </div>

  {latest.length === 0 ? (
    <div class="max-w-[var(--max-w)] mx-auto px-[var(--gutter)]">
      <div class="rounded-[var(--radius-lg)] border border-dashed border-border-hi p-12 text-center">
        <p class="text-muted text-[14px]">
          Fresh writing is brewing. In the meantime, find me on{' '}
          <a href="https://www.linkedin.com/in/tim-hoover/" target="_blank" rel="noopener noreferrer" class="text-cool hover:opacity-75 transition-opacity">
            LinkedIn
          </a>.
        </p>
      </div>
    </div>
  ) : (
    <div class="scroller">
      <div class="scroller-track">
        {latest.map((note) => (
          <NoteCard
            title={note.data.title}
            summary={note.data.summary}
            date={note.data.date}
            linkedin_url={note.data.linkedin_url}
            cover_image={note.data.cover_image}
          />
        ))}
      </div>
    </div>
  )}
</section>

<style>
  .scroller {
    overflow-x: auto;
    overflow-y: hidden;
    scroll-snap-type: x proximity;
    padding-bottom: 8px;
    scrollbar-width: thin;
    scrollbar-color: var(--border-hi) transparent;
  }
  .scroller::-webkit-scrollbar { height: 8px; }
  .scroller::-webkit-scrollbar-thumb { background: var(--border-hi); border-radius: 4px; }
  .scroller-track {
    display: flex;
    gap: 20px;
    padding: 0 var(--gutter);
    width: max-content;
  }
</style>
```

- [ ] **Step 3: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: note card + notes scroller with empty state"
```

---

## Task 15: Homepage composition

**Files:**
- Modify: `/Users/timothyhoover/development/hooverstack/src/pages/index.astro`

- [ ] **Step 1: Final homepage composition**

Replace `src/pages/index.astro`:
```astro
---
import BaseLayout from '~/layouts/base-layout.astro';
import Nav from '~/components/nav.astro';
import Hero from '~/components/hero.astro';
import ExperienceScroller from '~/components/experience-scroller.astro';
import NotesScroller from '~/components/notes-scroller.astro';
import Footer from '~/components/footer.astro';
---
<BaseLayout
  title="Tim Hoover — hooverstack.com"
  description="Engineering leader shipping AI-native software. Engineering Manager at DoorLoop. Based in Miami Beach."
  path="/"
>
  <Nav />
  <main>
    <Hero />
    <ExperienceScroller />
    <NotesScroller />
  </main>
  <Footer />
</BaseLayout>
```

- [ ] **Step 2: Visual + build check**

Run `pnpm dev`. Should scroll cleanly: Hero → Experience (4 cards) → Notes (empty state) → Footer. All fits and looks right on a 1440×900 viewport. Resize down to ~375px for mobile check — scrollers should still work horizontally.

Then run `pnpm build` — expected: clean build, 1 page generated.

- [ ] **Step 3: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: compose homepage — hero, experience, notes, footer"
```

---

## Task 16: `/about` page (MDX)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/pages/about.mdx`

- [ ] **Step 1: Create about page as MDX with base layout frontmatter**

`src/pages/about.mdx`:
```mdx
---
layout: ../layouts/base-layout.astro
title: "About — Tim Hoover"
description: "From audio engineering at Universal Music to engineering management at DoorLoop. The long version."
path: "/about"
---
import Nav from '~/components/nav.astro';
import Footer from '~/components/footer.astro';

<Nav />

<article class="about-article">

# About

I'm Tim. I build software, and right now the most interesting thing I'm doing is shipping AI products and rewiring how engineering teams work with AI.

## Currently

**Engineering Manager at [DoorLoop](https://doorloop.com).** My team builds AI-powered financial reporting — helping property managers and investors understand their portfolios without spreadsheet archaeology. Alongside the product work, I've been leading the org's move to AI-first team collaboration: the tooling, the habits, the rituals, the prompts. Figuring this out in 2026 is a lot like figuring out how to ship web apps in 2010 — the right answers aren't written down yet.

## Before DoorLoop

**[Porter](https://orderwithporter.com)** (2021–2023). I was a software engineer on Porter — the multi-vendor ordering platform that gets QR codes and ordering links in front of customers at food halls, breweries, festivals, and food trucks. I worked across product and engineering as the platform grew to 300,000+ active users.

**Freelance in Madrid** (2018–2021). Custom websites for Spanish real estate companies. Bilingual sites, bilingual clients. I got very good at translating vague brand directions into working software on tight timelines. I also got good at Spanish.

## Before software

Before I wrote code for a living I was an **Audio Engineer and Producer at Universal Music / Decca Records** in London (2014–2017). I studied at **Liverpool John Moores University** from 2011–2014. I pivoted to software in 2018.

Two habits from that era that still show up in how I build: sweating the last 5%, and treating every release like someone's going to listen to it on repeat.

## Say hello

If you want to talk about AI products, AI-first teams, or just about building things — I'm at [tim@hooverstack.com](mailto:tim@hooverstack.com) and on [LinkedIn](https://www.linkedin.com/in/tim-hoover/).

</article>

<Footer />

<style>
  .about-article {
    max-width: 720px;
    margin: 0 auto;
    padding: 140px var(--gutter) 80px;
    font-size: 17px;
    line-height: 1.7;
  }
  .about-article :global(h1) {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: clamp(40px, 5vw, 64px);
    letter-spacing: -0.03em;
    line-height: 1.05;
    margin: 0 0 40px;
  }
  .about-article :global(h2) {
    font-family: var(--font-display);
    font-weight: 700;
    font-size: clamp(22px, 2.5vw, 30px);
    letter-spacing: -0.02em;
    margin: 56px 0 14px;
  }
  .about-article :global(p) {
    margin: 0 0 20px;
    color: var(--text);
  }
  .about-article :global(a) {
    color: var(--accent-cool);
    text-decoration: underline;
    text-decoration-color: rgba(94, 242, 255, 0.35);
    text-underline-offset: 3px;
    transition: text-decoration-color var(--dur-fast);
  }
  .about-article :global(a:hover) {
    text-decoration-color: var(--accent-cool);
  }
  .about-article :global(strong) {
    color: var(--text);
    font-weight: 600;
  }
</style>
```

- [ ] **Step 2: Visual + build check**

Run `pnpm dev`, navigate to `/about`. Expected: long-form essay with the journey, serif-like display headings, cyan underlined links, `Nav` top and `Footer` at the bottom.

Then `pnpm build` — expected: 2 pages generated.

- [ ] **Step 3: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: /about page with the narrative"
```

---

## Task 17: `/notes` index page

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/pages/notes/index.astro`

- [ ] **Step 1: Create notes index**

`src/pages/notes/index.astro`:
```astro
---
import { getCollection } from 'astro:content';
import BaseLayout from '~/layouts/base-layout.astro';
import Nav from '~/components/nav.astro';
import Footer from '~/components/footer.astro';
import NoteCard from '~/components/note-card.astro';

const allNotes = await getCollection('notes');
const sorted = allNotes.sort((a, b) => b.data.date.localeCompare(a.data.date));
---
<BaseLayout
  title="Notes — Tim Hoover"
  description="Writing from Tim Hoover — AI engineering, product, and team workflow."
  path="/notes"
  ogImage="/og/notes.png"
>
  <Nav />
  <main class="pt-32 pb-20 max-w-[var(--max-w)] mx-auto px-[var(--gutter)]">
    <header class="mb-12">
      <h1 class="font-display font-bold text-[clamp(40px,5vw,64px)] tracking-[-0.03em] leading-tight">
        Notes
      </h1>
      <p class="mt-4 text-muted max-w-xl">
        Writing on AI engineering, products, and how I work. Full posts live on LinkedIn —
        these cards are an index.
      </p>
    </header>

    {sorted.length === 0 ? (
      <div class="rounded-[var(--radius-lg)] border border-dashed border-border-hi p-16 text-center">
        <p class="text-muted">
          Nothing published yet. First post soon. In the meantime, I'm on{' '}
          <a href="https://www.linkedin.com/in/tim-hoover/" target="_blank" rel="noopener noreferrer" class="text-cool hover:opacity-75 transition-opacity">
            LinkedIn
          </a>.
        </p>
      </div>
    ) : (
      <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((note) => (
          <NoteCard
            title={note.data.title}
            summary={note.data.summary}
            date={note.data.date}
            linkedin_url={note.data.linkedin_url}
            cover_image={note.data.cover_image}
          />
        ))}
      </div>
    )}
  </main>
  <Footer />
</BaseLayout>
```

- [ ] **Step 2: Verify**

Run `pnpm dev`, navigate to `/notes`. Expected: empty-state card with "Nothing published yet. First post soon." and a cyan LinkedIn link.

`pnpm build` — expected: 3 pages generated.

- [ ] **Step 3: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: /notes index page"
```

---

## Task 18: Cursor trail module (TDD)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/cursor-trail.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/cursor-trail.test.ts`

- [ ] **Step 1: Write the failing tests**

`src/lib/cursor-trail.test.ts`:
```ts
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { initCursorTrail } from './cursor-trail';

describe('initCursorTrail', () => {
  let cleanup: (() => void) | undefined;

  beforeEach(() => {
    document.body.innerHTML = '';
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup?.();
    vi.useRealTimers();
  });

  it('appends 8 dot elements to the body', () => {
    cleanup = initCursorTrail({ touch: false, reducedMotion: false });
    const dots = document.querySelectorAll('.cursor-dot');
    expect(dots).toHaveLength(8);
  });

  it('no-ops on touch devices', () => {
    cleanup = initCursorTrail({ touch: true, reducedMotion: false });
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(0);
  });

  it('no-ops when reduced-motion is preferred', () => {
    cleanup = initCursorTrail({ touch: false, reducedMotion: true });
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(0);
  });

  it('cleanup removes all dots', () => {
    cleanup = initCursorTrail({ touch: false, reducedMotion: false });
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(8);
    cleanup();
    expect(document.querySelectorAll('.cursor-dot')).toHaveLength(0);
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
pnpm test src/lib/cursor-trail.test.ts
```

Expected: FAIL — `Cannot find module './cursor-trail'`.

- [ ] **Step 3: Implement cursor-trail.ts**

`src/lib/cursor-trail.ts`:
```ts
export type CursorTrailOptions = {
  touch: boolean;
  reducedMotion: boolean;
};

const DOT_COUNT = 8;
const COLORS: Array<[number, number, number]> = [
  [255, 61, 138],   // magenta
  [255, 61, 138],
  [240, 86, 170],
  [210, 120, 200],
  [170, 160, 230],
  [130, 200, 240],
  [100, 225, 250],
  [94, 242, 255],   // cyan
];

export function initCursorTrail(
  options?: Partial<CursorTrailOptions>,
): () => void {
  const opts: CursorTrailOptions = {
    touch: options?.touch ?? matchMedia('(hover: none)').matches,
    reducedMotion:
      options?.reducedMotion ??
      matchMedia('(prefers-reduced-motion: reduce)').matches,
  };

  if (opts.touch || opts.reducedMotion) {
    return () => {};
  }

  const dots: Array<{ el: HTMLDivElement; x: number; y: number }> = [];
  for (let i = 0; i < DOT_COUNT; i++) {
    const el = document.createElement('div');
    el.className = 'cursor-dot';
    const progress = i / (DOT_COUNT - 1);
    const size = 7 - progress * 4;
    const opacity = 0.9 - progress * 0.6;
    const [r, g, b] = COLORS[i];
    el.setAttribute(
      'style',
      [
        'position: fixed',
        'top: 0',
        'left: 0',
        'pointer-events: none',
        'z-index: 9999',
        'border-radius: 50%',
        'will-change: transform',
        'transform: translate(-50%, -50%)',
        `width: ${size}px`,
        `height: ${size}px`,
        `background: rgba(${r}, ${g}, ${b}, ${opacity.toFixed(2)})`,
      ].join('; '),
    );
    document.body.appendChild(el);
    dots.push({ el, x: window.innerWidth / 2, y: window.innerHeight / 2 });
  }

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  const onMouseMove = (e: MouseEvent) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  };
  document.addEventListener('mousemove', onMouseMove);

  let rafId = 0;
  const tick = () => {
    dots[0].x += (mouseX - dots[0].x) * 0.28;
    dots[0].y += (mouseY - dots[0].y) * 0.28;
    for (let i = 1; i < DOT_COUNT; i++) {
      const ease = Math.max(0.04, 0.22 - i * 0.02);
      dots[i].x += (dots[i - 1].x - dots[i].x) * ease;
      dots[i].y += (dots[i - 1].y - dots[i].y) * ease;
    }
    for (const d of dots) {
      const size = parseFloat(d.el.style.width);
      d.el.style.transform = `translate(${d.x - size / 2}px, ${d.y - size / 2}px)`;
    }
    rafId = requestAnimationFrame(tick);
  };
  rafId = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(rafId);
    document.removeEventListener('mousemove', onMouseMove);
    for (const d of dots) d.el.remove();
  };
}
```

- [ ] **Step 4: Run tests to verify pass**

```bash
pnpm test src/lib/cursor-trail.test.ts
```

Expected: 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: cursor trail module with tests"
```

---

## Task 19: Typewriter module (TDD)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/typewriter.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/typewriter.test.ts`

- [ ] **Step 1: Write the failing tests**

`src/lib/typewriter.test.ts`:
```ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { typewrite } from './typewriter';

describe('typewrite', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    vi.useFakeTimers();
  });

  it('types out text one character at a time', () => {
    const el = document.createElement('p');
    el.textContent = 'Hi';
    document.body.appendChild(el);

    typewrite(el, { speed: 10, delay: 0, reducedMotion: false });
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('H|');

    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('Hi|');
  });

  it('removes cursor after 1200ms once typing completes', () => {
    const el = document.createElement('p');
    el.textContent = 'ok';
    document.body.appendChild(el);

    typewrite(el, { speed: 5, delay: 0, reducedMotion: false });
    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('ok|');

    vi.advanceTimersByTime(1200);
    expect(el.textContent).toBe('ok');
  });

  it('shows text immediately when reducedMotion is true', () => {
    const el = document.createElement('p');
    el.textContent = 'Full text';
    document.body.appendChild(el);

    typewrite(el, { reducedMotion: true });
    expect(el.textContent).toBe('Full text');
  });

  it('respects the initial delay before typing starts', () => {
    const el = document.createElement('p');
    el.textContent = 'X';
    document.body.appendChild(el);

    typewrite(el, { speed: 10, delay: 500, reducedMotion: false });
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(499);
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(1);
    expect(el.textContent).toBe('|');

    vi.advanceTimersByTime(10);
    expect(el.textContent).toBe('X|');
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
pnpm test src/lib/typewriter.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement typewriter.ts**

`src/lib/typewriter.ts`:
```ts
export type TypewriteOptions = {
  speed?: number;        // ms per character
  delay?: number;        // ms before typing starts
  reducedMotion?: boolean;
};

export function typewrite(el: HTMLElement, options: TypewriteOptions = {}): void {
  const { speed = 38, delay = 0 } = options;
  const reducedMotion =
    options.reducedMotion ?? matchMedia('(prefers-reduced-motion: reduce)').matches;

  const full = (el.textContent ?? '').trim();

  if (reducedMotion) {
    el.textContent = full;
    return;
  }

  el.textContent = '';

  const cursor = document.createElement('span');
  cursor.className = 'type-cursor';
  cursor.textContent = '|';
  el.appendChild(cursor);

  let i = 0;
  const typeNext = () => {
    if (i < full.length) {
      el.insertBefore(document.createTextNode(full[i]), cursor);
      i++;
      setTimeout(typeNext, speed);
    } else {
      setTimeout(() => cursor.remove(), 1200);
    }
  };
  setTimeout(typeNext, delay);
}

export function initTypewriters(selector = '[data-typewriter]'): void {
  const els = Array.from(document.querySelectorAll<HTMLElement>(selector));
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        typewrite(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.5 });
  for (const el of els) observer.observe(el);
}
```

- [ ] **Step 4: Run tests to verify pass**

```bash
pnpm test src/lib/typewriter.test.ts
```

Expected: 4 tests pass.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: typewriter module with tests"
```

---

## Task 20: Scroll reveal module (TDD)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/scroll-reveal.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/scroll-reveal.test.ts`

- [ ] **Step 1: Write the failing tests**

`src/lib/scroll-reveal.test.ts`:
```ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { initScrollReveal } from './scroll-reveal';

type ObserverCallback = (entries: IntersectionObserverEntry[]) => void;

class MockIntersectionObserver {
  static lastInstance: MockIntersectionObserver | null = null;
  callback: ObserverCallback;
  observed: Element[] = [];
  unobserved: Element[] = [];

  constructor(cb: ObserverCallback) {
    this.callback = cb;
    MockIntersectionObserver.lastInstance = this;
  }
  observe(el: Element) { this.observed.push(el); }
  unobserve(el: Element) { this.unobserved.push(el); }
  disconnect() {}
}

describe('initScrollReveal', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  it('observes all elements matching the selector', () => {
    const a = document.createElement('div'); a.dataset.reveal = '';
    const b = document.createElement('div'); b.dataset.reveal = '';
    const c = document.createElement('div'); // no data-reveal
    document.body.append(a, b, c);

    initScrollReveal();
    const inst = MockIntersectionObserver.lastInstance!;
    expect(inst.observed).toHaveLength(2);
    expect(inst.observed).toContain(a);
    expect(inst.observed).toContain(b);
  });

  it('adds the "revealed" class and unobserves on intersection', () => {
    const el = document.createElement('div'); el.dataset.reveal = '';
    document.body.append(el);

    initScrollReveal();
    const inst = MockIntersectionObserver.lastInstance!;
    inst.callback([{ isIntersecting: true, target: el } as IntersectionObserverEntry]);

    expect(el.classList.contains('revealed')).toBe(true);
    expect(inst.unobserved).toContain(el);
  });

  it('does nothing for non-intersecting entries', () => {
    const el = document.createElement('div'); el.dataset.reveal = '';
    document.body.append(el);

    initScrollReveal();
    const inst = MockIntersectionObserver.lastInstance!;
    inst.callback([{ isIntersecting: false, target: el } as IntersectionObserverEntry]);

    expect(el.classList.contains('revealed')).toBe(false);
    expect(inst.unobserved).not.toContain(el);
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
pnpm test src/lib/scroll-reveal.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement scroll-reveal.ts**

`src/lib/scroll-reveal.ts`:
```ts
export function initScrollReveal(selector = '[data-reveal]'): void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
  if (elements.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

  for (const el of elements) observer.observe(el);
}
```

- [ ] **Step 4: Run tests to verify pass**

```bash
pnpm test src/lib/scroll-reveal.test.ts
```

Expected: 3 tests pass.

- [ ] **Step 5: Add the CSS for revealed elements to global.css**

Append to `src/styles/global.css`:
```css
[data-reveal] {
  opacity: 0;
  transform: translateY(16px);
  transition: opacity var(--dur-slow) var(--ease), transform var(--dur-slow) var(--ease);
}
[data-reveal].revealed {
  opacity: 1;
  transform: translateY(0);
}
```

- [ ] **Step 6: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: scroll reveal module with tests"
```

---

## Task 21: Nav blur module (TDD)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/nav-blur.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/nav-blur.test.ts`

- [ ] **Step 1: Write the failing tests**

`src/lib/nav-blur.test.ts`:
```ts
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { initNavBlur } from './nav-blur';

describe('initNavBlur', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('does nothing if no nav or sentinel is present', () => {
    expect(() => initNavBlur()).not.toThrow();
  });

  it('adds blurred class when sentinel leaves the viewport', () => {
    const nav = document.createElement('nav');
    nav.id = 'site-nav';
    const sentinel = document.createElement('div');
    sentinel.id = 'hero';
    document.body.append(nav, sentinel);

    const observeMock = vi.fn();
    let capturedCallback:
      | ((entries: IntersectionObserverEntry[]) => void)
      | undefined;
    class FakeIO {
      constructor(cb: (entries: IntersectionObserverEntry[]) => void) {
        capturedCallback = cb;
      }
      observe = observeMock;
      unobserve() {}
      disconnect() {}
    }
    vi.stubGlobal('IntersectionObserver', FakeIO);

    initNavBlur();
    expect(observeMock).toHaveBeenCalledWith(sentinel);

    capturedCallback?.([{ isIntersecting: false, target: sentinel } as IntersectionObserverEntry]);
    expect(nav.classList.contains('blurred')).toBe(true);

    capturedCallback?.([{ isIntersecting: true, target: sentinel } as IntersectionObserverEntry]);
    expect(nav.classList.contains('blurred')).toBe(false);
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
pnpm test src/lib/nav-blur.test.ts
```

Expected: FAIL.

- [ ] **Step 3: Implement nav-blur.ts**

`src/lib/nav-blur.ts`:
```ts
export function initNavBlur(
  navSelector = '#site-nav',
  sentinelSelector = '#hero',
): void {
  const nav = document.querySelector<HTMLElement>(navSelector);
  const sentinel = document.querySelector<HTMLElement>(sentinelSelector);
  if (!nav || !sentinel) return;

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        nav.classList.remove('blurred');
      } else {
        nav.classList.add('blurred');
      }
    }
  }, { threshold: 0 });

  observer.observe(sentinel);
}
```

- [ ] **Step 4: Run tests to verify pass**

```bash
pnpm test src/lib/nav-blur.test.ts
```

Expected: 2 tests pass.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: nav blur module with tests"
```

---

## Task 22: Wire animations into base layout

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/site-init.ts`
- Modify: `/Users/timothyhoover/development/hooverstack/src/layouts/base-layout.astro`

- [ ] **Step 1: Create the site-init entry module**

`src/lib/site-init.ts`:
```ts
import { initCursorTrail } from './cursor-trail';
import { initTypewriters } from './typewriter';
import { initScrollReveal } from './scroll-reveal';
import { initNavBlur } from './nav-blur';
import { initTerminalTrigger } from './terminal-trigger';

function boot() {
  initNavBlur();
  initScrollReveal();
  initTypewriters();
  initCursorTrail();
  initTerminalTrigger();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
```

Note: `terminal-trigger.ts` does not exist yet — this import will error on build until Task 25 lands. That's expected; the module will be added in Task 25. To avoid a broken build in the interim, temporarily inline-stub it:

Append at the bottom of `site-init.ts`:
```ts
// Stub until Task 25 lands terminal-trigger
```

Change the import to:
```ts
const initTerminalTrigger = () => {};
```

(Remove both the import and the stub once Task 25 replaces them.)

- [ ] **Step 2: Load site-init from base-layout.astro**

Edit `src/layouts/base-layout.astro` — add a script tag just before `</body>`:

```astro
    <slot />
    <script>
      import '~/lib/site-init.ts';
    </script>
  </body>
</html>
```

- [ ] **Step 3: Visual check**

Run `pnpm dev`, open homepage:
- Move your mouse — cursor trail of magenta-to-cyan dots follows
- Reload — the hero statement types out character by character
- Scroll past the hero — nav gets a blurred background
- Sections fade/slide in as you scroll

- [ ] **Step 4: Test `prefers-reduced-motion`**

Open DevTools → Rendering panel → set "Emulate CSS media feature prefers-reduced-motion" to "reduce". Reload. Expected: cursor trail gone, typewriter instantly renders full text, scroll reveals instant.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: wire cursor trail, typewriter, scroll reveal, nav blur"
```

---

## Task 23: Terminal commands module (TDD)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/terminal/types.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/terminal/commands.ts`
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/terminal/commands.test.ts`

- [ ] **Step 1: Create the types module**

`src/lib/terminal/types.ts`:
```ts
export type CommandOutput =
  | { kind: 'text'; lines: string[] }
  | { kind: 'navigate'; url: string; external?: boolean }
  | { kind: 'clear' }
  | { kind: 'exit' };

export type Command = {
  name: string;
  description: string;
  run(args: string[]): CommandOutput;
};
```

- [ ] **Step 2: Write the failing tests**

`src/lib/terminal/commands.test.ts`:
```ts
import { describe, it, expect } from 'vitest';
import { commands, runCommand } from './commands';

describe('terminal commands', () => {
  it('help lists every registered command', () => {
    const result = runCommand('help');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      for (const cmd of commands) {
        expect(result.lines.join('\n')).toContain(cmd.name);
      }
    }
  });

  it('whoami returns a bio block with name and role', () => {
    const result = runCommand('whoami');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      const text = result.lines.join('\n');
      expect(text).toMatch(/Tim Hoover/);
      expect(text).toMatch(/Engineering Manager/);
      expect(text).toMatch(/Miami Beach/);
    }
  });

  it('ls lists sections', () => {
    const result = runCommand('ls');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      const joined = result.lines.join('\n');
      expect(joined).toContain('about');
      expect(joined).toContain('notes');
    }
  });

  it('open linkedin returns a navigate instruction with the LinkedIn URL', () => {
    const result = runCommand('open linkedin');
    expect(result).toEqual({
      kind: 'navigate',
      url: 'https://www.linkedin.com/in/tim-hoover/',
      external: true,
    });
  });

  it('open email returns a mailto navigate', () => {
    const result = runCommand('open email');
    expect(result).toEqual({
      kind: 'navigate',
      url: 'mailto:tim@hooverstack.com',
    });
  });

  it('cd about returns a navigate to /about (same-origin)', () => {
    const result = runCommand('cd about');
    expect(result).toEqual({ kind: 'navigate', url: '/about' });
  });

  it('clear returns a clear instruction', () => {
    expect(runCommand('clear')).toEqual({ kind: 'clear' });
  });

  it('exit returns an exit instruction', () => {
    expect(runCommand('exit')).toEqual({ kind: 'exit' });
  });

  it('unknown commands return a snarky text message', () => {
    const result = runCommand('sudo rm -rf');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      expect(result.lines.join('\n')).toMatch(/not found/i);
    }
  });

  it('handles blank input as a no-op text (one empty line)', () => {
    const result = runCommand('');
    expect(result.kind).toBe('text');
    if (result.kind === 'text') {
      expect(result.lines).toEqual(['']);
    }
  });
});
```

- [ ] **Step 3: Run tests to verify they fail**

```bash
pnpm test src/lib/terminal/commands.test.ts
```

Expected: FAIL.

- [ ] **Step 4: Implement commands.ts**

`src/lib/terminal/commands.ts`:
```ts
import type { Command, CommandOutput } from './types';

const OPEN_TARGETS: Record<string, { url: string; external?: boolean }> = {
  linkedin: { url: 'https://www.linkedin.com/in/tim-hoover/', external: true },
  email:    { url: 'mailto:tim@hooverstack.com' },
  cv:       { url: '/resume.pdf', external: true },
  doorloop: { url: 'https://doorloop.com',       external: true },
  porter:   { url: 'https://orderwithporter.com', external: true },
};

const CD_TARGETS: Record<string, string> = {
  about: '/about',
  notes: '/notes',
  '/': '/',
  home: '/',
};

export const commands: Command[] = [
  {
    name: 'help',
    description: 'show this list',
    run: () => ({ kind: 'text', lines: helpLines() }),
  },
  {
    name: 'whoami',
    description: 'who is this',
    run: () => ({
      kind: 'text',
      lines: [
        'Tim Hoover',
        'Engineering Manager — DoorLoop',
        'Building AI-powered financial reporting and AI-first team workflows.',
        'Miami Beach · EN / ES',
      ],
    }),
  },
  {
    name: 'ls',
    description: 'list sections',
    run: () => ({
      kind: 'text',
      lines: ['about/', 'notes/'],
    }),
  },
  {
    name: 'open',
    description: 'open a link: linkedin, email, cv, doorloop, porter',
    run: (args) => {
      const target = args[0]?.toLowerCase();
      if (!target) {
        return { kind: 'text', lines: ['usage: open <target> — try "open linkedin"'] };
      }
      const match = OPEN_TARGETS[target];
      if (!match) {
        return { kind: 'text', lines: [`open: unknown target "${target}"`] };
      }
      return { kind: 'navigate', url: match.url, external: match.external };
    },
  },
  {
    name: 'cd',
    description: 'navigate: about, notes, /',
    run: (args) => {
      const target = args[0]?.toLowerCase() ?? '/';
      const url = CD_TARGETS[target];
      if (!url) {
        return { kind: 'text', lines: [`cd: no such section "${target}"`] };
      }
      return { kind: 'navigate', url };
    },
  },
  {
    name: 'contact',
    description: 'email and linkedin',
    run: () => ({
      kind: 'text',
      lines: [
        'email:    tim@hooverstack.com',
        'linkedin: https://www.linkedin.com/in/tim-hoover/',
      ],
    }),
  },
  {
    name: 'clear',
    description: 'clear the terminal',
    run: () => ({ kind: 'clear' }),
  },
  {
    name: 'exit',
    description: 'close the terminal',
    run: () => ({ kind: 'exit' }),
  },
];

function helpLines(): string[] {
  const longest = Math.max(...commands.map((c) => c.name.length));
  return [
    'available commands:',
    ...commands.map((c) => `  ${c.name.padEnd(longest + 2)}${c.description}`),
  ];
}

const SNARK = [
  'command not found: sudo make-me-a-sandwich',
  "nice try. i'm just a personal site.",
  "that's above my pay grade.",
];

export function runCommand(input: string): CommandOutput {
  const trimmed = input.trim();
  if (trimmed === '') {
    return { kind: 'text', lines: [''] };
  }
  const [name, ...args] = trimmed.split(/\s+/);
  const cmd = commands.find((c) => c.name === name.toLowerCase());
  if (!cmd) {
    const idx = Math.floor(Math.random() * SNARK.length);
    return { kind: 'text', lines: [`command not found: ${name}`, SNARK[idx]] };
  }
  return cmd.run(args);
}
```

- [ ] **Step 5: Run tests to verify pass**

```bash
pnpm test src/lib/terminal/commands.test.ts
```

Expected: 10 tests pass.

- [ ] **Step 6: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: terminal commands module with tests"
```

---

## Task 24: Terminal React component (RTL)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/components/terminal.tsx`
- Create: `/Users/timothyhoover/development/hooverstack/tests/components/terminal.test.tsx`

- [ ] **Step 1: Write failing RTL tests**

`tests/components/terminal.test.tsx`:
```tsx
import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Terminal } from '~/components/terminal';

afterEach(cleanup);

describe('<Terminal />', () => {
  it('renders with a prompt and input when open', () => {
    render(<Terminal open onClose={() => {}} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeInTheDocument();
  });

  it('does not render when closed', () => {
    render(<Terminal open={false} onClose={() => {}} />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('executes a command on Enter and shows output', async () => {
    const user = userEvent.setup();
    render(<Terminal open onClose={() => {}} />);
    const input = screen.getByRole('textbox');
    await user.type(input, 'whoami{Enter}');
    expect(screen.getByText(/Tim Hoover/)).toBeInTheDocument();
    expect(screen.getByText(/Engineering Manager/)).toBeInTheDocument();
  });

  it('calls onClose when exit is typed', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Terminal open onClose={onClose} />);
    await user.type(screen.getByRole('textbox'), 'exit{Enter}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('calls onClose when Escape is pressed', async () => {
    const onClose = vi.fn();
    const user = userEvent.setup();
    render(<Terminal open onClose={onClose} />);
    await user.type(screen.getByRole('textbox'), '{Escape}');
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('clears the buffer on `clear`', async () => {
    const user = userEvent.setup();
    render(<Terminal open onClose={() => {}} />);
    const input = screen.getByRole('textbox');
    await user.type(input, 'whoami{Enter}');
    expect(screen.getByText(/Tim Hoover/)).toBeInTheDocument();
    await user.type(input, 'clear{Enter}');
    expect(screen.queryByText(/Tim Hoover/)).not.toBeInTheDocument();
  });

  it('recalls the previous command with ArrowUp', async () => {
    const user = userEvent.setup();
    render(<Terminal open onClose={() => {}} />);
    const input = screen.getByRole('textbox') as HTMLInputElement;
    await user.type(input, 'help{Enter}');
    await user.type(input, '{ArrowUp}');
    expect(input.value).toBe('help');
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
pnpm test tests/components/terminal.test.tsx
```

Expected: FAIL.

- [ ] **Step 3: Implement terminal.tsx**

`src/components/terminal.tsx`:
```tsx
import { useEffect, useReducer, useRef } from 'react';
import { runCommand } from '~/lib/terminal/commands';
import type { CommandOutput } from '~/lib/terminal/types';

type Entry =
  | { kind: 'input'; text: string }
  | { kind: 'output'; lines: string[] };

type State = {
  buffer: Entry[];
  history: string[];
  historyIdx: number | null;
  current: string;
};

type Action =
  | { type: 'type'; value: string }
  | { type: 'submit'; input: string; result: CommandOutput }
  | { type: 'historyPrev' }
  | { type: 'historyNext' }
  | { type: 'clear' };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'type':
      return { ...state, current: action.value, historyIdx: null };
    case 'submit': {
      const trimmed = action.input.trim();
      const nextHistory = trimmed ? [...state.history, trimmed] : state.history;

      const echo: Entry = { kind: 'input', text: action.input };
      let nextBuffer: Entry[] = [...state.buffer, echo];

      if (action.result.kind === 'text') {
        nextBuffer.push({ kind: 'output', lines: action.result.lines });
      } else if (action.result.kind === 'clear') {
        nextBuffer = [];
      }
      // navigate + exit handled in the submit handler

      return {
        buffer: nextBuffer,
        history: nextHistory,
        historyIdx: null,
        current: '',
      };
    }
    case 'historyPrev': {
      if (state.history.length === 0) return state;
      const idx =
        state.historyIdx === null
          ? state.history.length - 1
          : Math.max(0, state.historyIdx - 1);
      return { ...state, historyIdx: idx, current: state.history[idx] };
    }
    case 'historyNext': {
      if (state.historyIdx === null) return state;
      const idx = state.historyIdx + 1;
      if (idx >= state.history.length) {
        return { ...state, historyIdx: null, current: '' };
      }
      return { ...state, historyIdx: idx, current: state.history[idx] };
    }
    case 'clear':
      return { ...state, buffer: [] };
  }
}

const initial: State = {
  buffer: [{ kind: 'output', lines: ['Type "help" for commands. Esc to close.'] }],
  history: [],
  historyIdx: null,
  current: '',
};

export function Terminal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [state, dispatch] = useReducer(reducer, initial);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [state.buffer]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = state.current;
    const result = runCommand(input);
    dispatch({ type: 'submit', input, result });

    if (result.kind === 'navigate') {
      if (result.external) {
        window.open(result.url, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = result.url;
      }
    } else if (result.kind === 'exit') {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-label="Terminal"
      aria-modal="true"
      className="terminal-root"
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose();
      }}
    >
      <div ref={bodyRef} className="terminal-body">
        {state.buffer.map((entry, i) =>
          entry.kind === 'input' ? (
            <div key={i} className="terminal-line">
              <span className="terminal-prompt">~$</span> {entry.text}
            </div>
          ) : (
            entry.lines.map((line, j) => (
              <div key={`${i}-${j}`} className="terminal-line terminal-output">
                {line}
              </div>
            ))
          ),
        )}
      </div>
      <form onSubmit={handleSubmit} className="terminal-form">
        <span className="terminal-prompt">~$</span>
        <input
          ref={inputRef}
          type="text"
          role="textbox"
          aria-label="Command input"
          className="terminal-input"
          value={state.current}
          onChange={(e) => dispatch({ type: 'type', value: e.target.value })}
          onKeyDown={(e) => {
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              dispatch({ type: 'historyPrev' });
            } else if (e.key === 'ArrowDown') {
              e.preventDefault();
              dispatch({ type: 'historyNext' });
            }
          }}
          autoComplete="off"
          spellCheck={false}
        />
      </form>
      <style>{`
        .terminal-root {
          position: fixed;
          left: 0;
          right: 0;
          bottom: 0;
          height: 40vh;
          background: var(--bg-2);
          border-top: 2px solid var(--accent-hot);
          color: var(--text);
          font-family: ui-monospace, SFMono-Regular, 'JetBrains Mono', monospace;
          font-size: 13px;
          z-index: 9998;
          display: flex;
          flex-direction: column;
        }
        .terminal-body {
          flex: 1;
          overflow-y: auto;
          padding: 16px 20px;
          line-height: 1.55;
        }
        .terminal-line { white-space: pre; }
        .terminal-output { color: var(--muted); }
        .terminal-prompt { color: var(--accent-cool); }
        .terminal-form {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-top: 1px solid var(--border);
        }
        .terminal-input {
          flex: 1;
          background: transparent;
          border: none;
          outline: none;
          color: var(--text);
          font-family: inherit;
          font-size: inherit;
        }
      `}</style>
    </div>
  );
}
```

- [ ] **Step 4: Run tests to verify pass**

```bash
pnpm test tests/components/terminal.test.tsx
```

Expected: 7 tests pass.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: terminal react component with tests"
```

---

## Task 25: Terminal trigger (lazy import)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/src/lib/terminal-trigger.ts`
- Modify: `/Users/timothyhoover/development/hooverstack/src/lib/site-init.ts`

- [ ] **Step 1: Create terminal trigger**

`src/lib/terminal-trigger.ts`:
```ts
let mounted = false;
let root: any = null; // React Root — typed loosely to avoid importing React here

export function initTerminalTrigger(): void {
  document.addEventListener('keydown', onKeydown);
}

async function onKeydown(e: KeyboardEvent) {
  // Ignore when focused in an input, textarea, or contentEditable element
  const t = e.target as HTMLElement | null;
  if (
    t &&
    (t.tagName === 'INPUT' ||
      t.tagName === 'TEXTAREA' ||
      t.isContentEditable)
  ) {
    return;
  }
  if (e.key !== '~' && e.key !== '`') return;

  e.preventDefault();
  await mountTerminal();
}

async function mountTerminal() {
  const [{ createRoot }, { Terminal }, React] = await Promise.all([
    import('react-dom/client'),
    import('~/components/terminal'),
    import('react'),
  ]);

  if (mounted) return;
  mounted = true;

  const container = document.createElement('div');
  container.id = 'terminal-mount';
  document.body.appendChild(container);

  root = createRoot(container);
  const close = () => {
    mounted = false;
    root.unmount();
    container.remove();
  };

  root.render(React.createElement(Terminal, { open: true, onClose: close }));
}
```

- [ ] **Step 2: Remove the stub in site-init.ts and wire the real trigger**

Update `src/lib/site-init.ts`:
```ts
import { initCursorTrail } from './cursor-trail';
import { initTypewriters } from './typewriter';
import { initScrollReveal } from './scroll-reveal';
import { initNavBlur } from './nav-blur';
import { initTerminalTrigger } from './terminal-trigger';

function boot() {
  initNavBlur();
  initScrollReveal();
  initTypewriters();
  initCursorTrail();
  initTerminalTrigger();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
```

- [ ] **Step 3: Manual smoke test**

Run `pnpm dev`. On the homepage, press `~`. Expected: terminal overlay slides up at the bottom, input focused, prompt visible. Type `whoami` and press Enter — bio block appears. Type `clear` — buffer clears. Press Escape — terminal closes. Press `~` again — reopens. Check DevTools network — the terminal JS chunk should only be fetched on the first `~` press, not on initial page load.

- [ ] **Step 4: Build check**

```bash
pnpm build
```

Expected: clean build. Check `dist/_astro/` — `terminal*.js` chunk should exist as a separate file (not bundled into the main entry).

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: terminal trigger with lazy import"
```

---

## Task 26: SEO — sitemap, robots, OG images, favicon

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/public/robots.txt`
- Create: `/Users/timothyhoover/development/hooverstack/public/favicon.svg`
- Create: `/Users/timothyhoover/development/hooverstack/public/og/home.png`
- Create: `/Users/timothyhoover/development/hooverstack/public/og/about.png`
- Create: `/Users/timothyhoover/development/hooverstack/public/og/notes.png`

- [ ] **Step 1: Create robots.txt**

`public/robots.txt`:
```
User-agent: *
Allow: /

Sitemap: https://hooverstack.com/sitemap-index.xml
```

- [ ] **Step 2: Create favicon.svg**

`public/favicon.svg`:
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect width="100" height="100" rx="18" fill="#0a0b10"/>
  <text x="50" y="66" text-anchor="middle" font-family="sans-serif" font-weight="900" font-size="56" fill="#ff3d8a">~</text>
</svg>
```

- [ ] **Step 3: Generate OG images (manual)**

For v1, create three 1200×630 PNGs matching the Miami Vice palette. Quickest path: use Figma, Canva, or a script with the `@vercel/og` package. Each should show:
- `og/home.png` — "Tim Hoover — Engineering leader shipping AI-native software"
- `og/about.png` — "About — Tim Hoover"
- `og/notes.png` — "Notes — writing from Tim Hoover"

Put them in `public/og/`.

If there isn't time before launch, ship with a single `og/home.png` used everywhere (already the default fallback in `base-layout.astro`). Create the others later.

- [ ] **Step 4: Verify sitemap builds**

```bash
pnpm build
```

Expected: `dist/sitemap-index.xml` and `dist/sitemap-0.xml` exist, referencing `/`, `/about`, `/notes`.

- [ ] **Step 5: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: seo — robots, favicon, og images, sitemap"
```

---

## Task 27: Plausible analytics

**Files:**
- Modify: `/Users/timothyhoover/development/hooverstack/src/layouts/base-layout.astro`

- [ ] **Step 1: Sign up for Plausible**

Manual step: create a site for `hooverstack.com` on plausible.io. Note the snippet — it will be something like:
```html
<script defer data-domain="hooverstack.com" src="https://plausible.io/js/script.js"></script>
```

- [ ] **Step 2: Add the snippet to base-layout.astro**

Add inside the `<head>` of `src/layouts/base-layout.astro`, just before `</head>`:

```astro
    {import.meta.env.PROD && (
      <script defer data-domain="hooverstack.com" src="https://plausible.io/js/script.js"></script>
    )}
```

This only loads Plausible in production builds — dev sessions don't pollute analytics.

- [ ] **Step 3: Verify build**

Run `pnpm build && pnpm preview`. Open the preview URL. View source. Expected: the Plausible `<script>` tag is present.

Run `pnpm dev`. View source. Expected: the Plausible tag is **absent**.

- [ ] **Step 4: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "feat: plausible analytics in production only"
```

---

## Task 28: Prepare for Vercel deploy (config, env)

**Files:**
- Create: `/Users/timothyhoover/development/hooverstack/vercel.json`

- [ ] **Step 1: Install Vercel CLI locally (optional) and ensure node 20 is specified**

Confirm `.nvmrc` says `20`. Vercel reads this.

- [ ] **Step 2: Create vercel.json**

`vercel.json`:
```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "buildCommand": "pnpm build",
  "installCommand": "pnpm install",
  "framework": "astro",
  "outputDirectory": "dist",
  "headers": [
    {
      "source": "/fonts/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    },
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "geolocation=(), microphone=(), camera=()" }
      ]
    }
  ]
}
```

- [ ] **Step 3: Commit**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "chore: vercel config + security headers + font caching"
```

---

## Task 29: Deploy + custom domain + timhoover.dev redirect

**Files:** (infrastructure — no code changes)

- [ ] **Step 1: Push the repo to GitHub**

Manual action: create a public repo `hooverstack` under Tim's GitHub account. Then:
```bash
git -C /Users/timothyhoover/development/hooverstack remote add origin git@github.com:<tim-github>/hooverstack.git
git -C /Users/timothyhoover/development/hooverstack branch -M main
git -C /Users/timothyhoover/development/hooverstack push -u origin main
```

- [ ] **Step 2: Import into Vercel**

On vercel.com, "Add New → Project" → select the repo. Vercel auto-detects Astro from `vercel.json`. No env vars needed at launch. Click Deploy.

Expected: first deploy succeeds; site live at `<project>.vercel.app`. Open it, smoke-test homepage + /about + /notes + terminal.

- [ ] **Step 3: Attach the custom domain**

In Vercel project settings → Domains:
- Add `hooverstack.com` (apex) and `www.hooverstack.com`
- Vercel will show DNS records to add
- At the domain registrar (wherever hooverstack.com is registered), add the A/AAAA records (or follow Vercel's nameserver instructions if using Vercel DNS)
- Verify propagation — `dig hooverstack.com` should resolve to Vercel

- [ ] **Step 4: Set up timhoover.dev → hooverstack.com 301 redirect**

Easiest path: use Cloudflare (free). At Cloudflare:
1. Add `timhoover.dev` as a site (if not already there)
2. Create a **Bulk Redirect** list: `https://*.timhoover.dev/*` + `https://timhoover.dev/*` → `https://hooverstack.com/$2` (or single-target `https://hooverstack.com`), status 301

Alternative: register `timhoover.dev` as a secondary domain in Vercel and add redirect rules in `vercel.json`:
```json
"redirects": [
  { "source": "/(.*)", "destination": "https://hooverstack.com/$1", "permanent": true, "has": [{ "type": "host", "value": "timhoover.dev" }] }
]
```
…but this requires Vercel to own the domain. Cloudflare is simpler if Tim wants the domain to stay where it is.

Verify: `curl -I https://timhoover.dev` should return `301 Location: https://hooverstack.com/`.

- [ ] **Step 5: Manual smoke test of production**

From a browser:
- `https://hooverstack.com/` loads the homepage
- `https://hooverstack.com/about` loads the about page
- `https://hooverstack.com/notes` loads the notes index
- Press `~` — terminal opens
- Check DevTools → Network — JS bundle for homepage is ≤ ~15KB gzipped (check with the JS size, not the total transfer size which includes images)
- `https://timhoover.dev` 301s to `https://hooverstack.com`
- No console errors

- [ ] **Step 6: Commit (if vercel.json changed for redirect)**

```bash
git -C /Users/timothyhoover/development/hooverstack add -A
git -C /Users/timothyhoover/development/hooverstack commit -m "chore: deploy + domain + timhoover.dev redirect" --allow-empty
```

---

## Task 30: Email forwarding via Cloudflare

**Files:** (infrastructure — no code changes)

- [ ] **Step 1: Add hooverstack.com to Cloudflare (if not already)**

In Cloudflare, add hooverstack.com as a zone. If DNS is managed by Vercel currently, decide whether to move DNS to Cloudflare (simpler for email routing) or keep it at Vercel and use an external forwarder like ImprovMX.

For this plan: **move DNS to Cloudflare**. At the registrar, change nameservers to Cloudflare's. Re-add the A/AAAA records that point to Vercel.

- [ ] **Step 2: Enable Email Routing**

In Cloudflare → Email Routing:
- Create forwarding address: `tim@hooverstack.com` → Tim's existing inbox (wherever he reads mail)
- Click "Enable Email Routing" — Cloudflare auto-adds MX records
- Send a test email to `tim@hooverstack.com` from another account — verify it lands in the target inbox

- [ ] **Step 3: Verify SPF / DMARC are set**

Cloudflare Email Routing typically adds SPF automatically. Confirm there's a TXT record for SPF. Optional: add a relaxed DMARC policy (`v=DMARC1; p=none; rua=mailto:tim@hooverstack.com`) — not strictly needed for forwarding-only use.

- [ ] **Step 4: No commit needed** (infrastructure only)

---

## Task 31: Lighthouse + reduced-motion + cross-browser audit

**Files:** (audit — no code changes unless issues found)

- [ ] **Step 1: Lighthouse on production**

In Chrome → DevTools → Lighthouse → **Mobile**, run Performance, Accessibility, Best Practices, SEO. All four ≥ 95.

Repeat on **Desktop**.

If Performance is below 95, the common culprits on this stack will be:
- Cursor trail rAF taking too many CPU cycles on lower-end hardware — consider throttling
- Unoptimized OG PNGs (huge bytes) — re-export at lower quality
- Fonts loading without `preload` — already preloaded in Task 5, verify

- [ ] **Step 2: prefers-reduced-motion smoke test**

DevTools → Rendering → emulate `prefers-reduced-motion: reduce`. Reload. Confirm:
- Cursor trail is gone
- Typewriter shows full text immediately
- Scroll reveals are instant (no fade/slide)
- Accent dot breathing is gone

- [ ] **Step 3: Cross-browser smoke test**

Open production on at minimum:
- iPhone Safari (use a real device or Chrome DevTools device emulation)
- Chrome desktop
- Firefox desktop

Verify:
- Homepage renders (hero, experience, notes, footer)
- Horizontal scrollers work with touch + mouse
- Nav blurs after scrolling past hero
- Terminal opens on `~` in each browser
- MDX `/about` page renders
- No console errors

- [ ] **Step 4: Axe accessibility scan**

In DevTools → Lighthouse → Accessibility, or use the axe DevTools extension. Target: 0 serious/critical issues. Expected findings and fixes if they appear:
- Missing heading levels — already addressed in hero/sections
- Insufficient contrast — muted text `#878192` on `#0a0b10` should meet WCAG AA; verify with the checker

- [ ] **Step 5: Fix any findings, commit per fix**

If issues are found, fix each in a separate focused commit. Example:
```bash
git -C /Users/timothyhoover/development/hooverstack commit -m "fix: bump muted color contrast to meet wcag aa"
```

---

## Task 32: Soft launch

**Files:** (launch — no code)

- [ ] **Step 1: Final check on live site**

Visit `https://hooverstack.com`. Check:
- Homepage looks right
- /about reads well
- /notes empty state is presentable
- Terminal easter egg works
- All links resolve (LinkedIn, DoorLoop, Porter in terminal, email)
- timhoover.dev 301s
- `tim@hooverstack.com` receives email

- [ ] **Step 2: Share with 2–3 trusted friends**

Send a casual message. Ask for reactions: tone, copy, anything that feels off, anything broken on their hardware.

- [ ] **Step 3: Iterate based on feedback**

Any tweaks land as small commits to `main`; Vercel auto-deploys. No ceremony.

- [ ] **Step 4: Public announce (optional)**

If Tim wants a launch post on LinkedIn, draft it separately. This plan ends at soft launch — a public announcement is Tim's call on timing.

---

## Spec coverage check

Each spec section mapped to a task:

| Spec section | Task(s) |
|---|---|
| §1 Overview | — (goal of the plan) |
| §2 Positioning & constraints | Covered in copy (§5 hero, §16 /about) via Tasks 11, 16 |
| §3 Visual design (palette, type, layout tokens) | Tasks 2, 4 |
| §4 Sitemap | Tasks 15, 16, 17 |
| §5 Homepage structure | Tasks 9, 11, 13, 14, 15 |
| §5 Experience timeline content | Task 6 |
| §6 Content model (notes schema, experience data, about MDX) | Tasks 6, 7, 16 |
| §7 Animations (cursor trail, typewriter, scroll reveal, nav blur, accent dot breathing) | Tasks 11, 18, 19, 20, 21, 22 |
| §8 Terminal easter egg | Tasks 23, 24, 25 |
| §9 Technical architecture (Astro, React islands, Tailwind tokens, content) | Tasks 1, 2, 7 |
| §9 Project structure | File-structure section at plan top; all subsequent tasks honor it |
| §10 Deployment & ops (Vercel, redirect, email, analytics, SEO) | Tasks 26, 27, 28, 29, 30 |
| §11 Accessibility & performance budget | Task 31 |
| §12 Out of scope / deferred | Intentionally not implemented |
| §13 Success criteria | Task 32 |
| §14 Implementation ordering | This task order |

---

## Notes for the implementing engineer

- **TDD where it fits.** Scaffolding (Tasks 1–5, 7, 9, 10, 12, 13, 14, 26–30) is verified via build/visual checks. Behavioral modules (Tasks 6, 18–21, 23, 24) are strict TDD.
- **Commit after every task.** If a task has sub-commits that make sense (e.g., test first, then impl), do them.
- **Don't skip hooks.** No `--no-verify`.
- **Kebab-case file names.** No `CursorTrail.tsx` — use `cursor-trail.tsx` (though for the terminal it's `terminal.tsx`, which happens to already be lowercase).
- **Font step is manual.** Task 4 needs you to go download the font files. Don't substitute — the spec is explicit about Clash Display + DM Sans.
- **Content gaps acknowledged in the spec (§5):** the final `/about` essay copy is drafted in Task 16 but Tim may refine it before public launch — that's content work, not a code change.
- **Stub before Task 25:** Task 22 introduces `initTerminalTrigger` as a stub; Task 25 replaces it with the real implementation. Don't skip the stub step or the build will fail between Tasks 22 and 25.
