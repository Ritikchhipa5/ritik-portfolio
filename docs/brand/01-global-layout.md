# 01 — Global: Layout, Header, Footer, SEO

Files: `app/layout.tsx`, `app/(website)/layout.tsx`, `components/header.tsx`, `components/footer.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`, `public/llms.txt`, `public/ads.txt`.

## What's good

- Fonts loaded via `next/font`, with thought given to preloading.
- Per-page metadata with canonicals on most pages; Person JSON-LD; sitemap; robots; `llms.txt` (forward-looking — nice).
- Header hides on scroll down, reappears on scroll up. Nice 404.

## Problems & fixes

### Intro animation (`app/(website)/layout.tsx`)
- Every page load hides all content for **1.25 s** (opacity 0, scroll locked) while the logo animates. Recruiters and clients clicking from LinkedIn/Upwork see a blank screen; it also delays LCP.
- **Fix:** run it once per session (`sessionStorage`), skip it when `prefers-reduced-motion` is set, and never on inner pages (case study / blog links shared directly).

### Custom cursor & hover sounds
- `SiteCursor` and `useHoverSound` on nav items (a musical note scale). Playful, but sound on hover is unexpected on a business site.
- **Fix:** make sound opt-in (small speaker toggle, default off), and hide the custom cursor on touch devices and with reduced motion.

### Whole site layout is `"use client"`
- `app/(website)/layout.tsx` is a client component. It works, but moving the intro state into a small client wrapper lets the header/footer render on the server. Performance = perceived professionalism.

### Navigation (`lib/constant.ts`)
- Order: Home, Case Studies, Portfolio, Blogs, Contact, About, Resume. "About" points to `/contact#about`.
- **Fix:** Work (Case Studies + Portfolio) · Services · About · Blog · Contact, and a highlighted **"Book a call"** button on the right. Put Resume in the footer and on About. Rename "Blogs" → "Blog" (singular is the convention). Give About its own page (see 09).

### Footer (`components/footer.tsx`)
- "Tell us what you're building" — "us" (see I vs we in 00).
- Good: Upwork Top Rated and LinkedIn badges. Add a **year + © line**, **email address in plain text**, and links to Privacy / Imprint if you add them.
- Add a small "Currently booking for: January 2027" line — scarcity + shows you're active.

### Metadata (`app/layout.tsx`)
- Title is long (~85 chars, Google cuts at ~60). → `Ritik Chhipa — AI SaaS & Mobile App Developer`.
- The `keywords` list (30 items including "full stack developer UAE") is ignored by Google and reads as keyword stuffing if anyone views source. Trim to ~8 or remove.
- `twitter.creator: "@ritikchhipa5"` — confirm the handle matches the X link (`x.com/Ritikchhipa5`). It does, good.

### JSON-LD Person schema (`app/layout.tsx`)
- **Remove `estimatedSalary` (median 25 USD/hour) and `offers.price: 25`.** This publicly prices you at $25/h, conflicts with your FAQ ($3k–$15k projects), and anchors clients low.
- `image` should be your headshot, not the OG banner.
- Add `alumniOf`/`worksFor` only if accurate; add `sameAs` for X and Instagram if you keep them.
- Add a `WebSite` schema and a `ProfessionalService` schema (name, areaServed, serviceType list, url).

### Ads (`app/layout.tsx`, `public/ads.txt`, root `ads.txt`)
- `google-adsense-account` meta + `ads.txt` signal you monetise the portfolio with ads. On a site whose job is to win $5k+ projects, that looks cheap.
- **Fix:** remove the AdSense meta and `ads.txt` unless ads actually run. Keep `app-ads.txt` only if the Sudoku app uses AdMob (AdMob checks it at the domain root). There's also a duplicate `ads.txt` at the repo root which isn't served — delete it.

### Sitemap (`app/sitemap.ts`)
- **Blog posts are missing** — only case-study slugs are added. Add `/blogs/[slug]` entries.
- Add `/apps/sudoku/privacy` (or keep it out intentionally).
- `lastModified: new Date()` on every build tells Google everything changes constantly; use each document's `_updatedAt` from Sanity.

### Manifest (`app/manifest.ts`)
- `short_name` is the full long title — it should be ≤12 chars: `"Ritik"` or `"RC"`.
- Description mentions Web3 and differs from the main description → align with 00.
- Add 192/512 PNG icons and a maskable icon.

### `llms.txt`
- Out of date: no Case Studies page, no AI positioning, says "Brand Identity" as a service. Regenerate it from the same `lib/brand.ts` source.

### Analytics
- GA4 is installed. Also set up:
  - **Conversion events**: `contact_form_submit`, `calendly_click`, `whatsapp_click`, `upwork_click`, `resume_download`. Without these you can't tell which pages bring clients.
  - **Google Search Console** + **Bing Webmaster Tools** with the sitemap submitted.
  - A cookie/consent notice if you target UK/EU clients (GA4 needs consent there).

### Accessibility (part of looking professional)
- Decorative images use `alt="Ritik"` (e.g. the faded white overlay in the hero and contact) → `alt=""`.
- Respect `prefers-reduced-motion` across GSAP/Lenis/framer animations.
- Check colour contrast of `text-gray-400` on white (fails WCAG AA for small text).

### Repo hygiene
- `README.md` is the default create-next-app text and mentions Geist (not used). If the repo is public, this is a portfolio piece too — write a proper README (stack, architecture, Lighthouse score, screenshots).
- `next.config.ts` allows images from **any** host (`hostname: "**"`). Restrict to `cdn.sanity.io` and the hosts you use.
- Dependency clean-up: `styled-components` and `react-portable-text` are never imported; `framer-motion` and `motion` are both used for the same thing (pick one); `moment` is used in one file (swap for the `date-fns` you already have); `recharts` is only pulled in by the unused shadcn `chart.tsx`. Removing these speeds up the build and shrinks the bundle.
