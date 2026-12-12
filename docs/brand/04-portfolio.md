# 04 — Portfolio (`/portfolio`)

Files: `app/(website)/portfolio/page.tsx`, `components/portfolio/portfolio-browser.tsx`, `portfolio-header.tsx`, `lib/portfolio-categories.ts`, `app/(website)/(components)/portfolio-card.tsx`, `portfolio-modal.tsx`, Sanity `portfolioType`.

## What's good
- Category browser, Sanity-driven, modal previews, links to case studies and live sites.
- Own metadata + canonical.

## Problems & fixes

### Portfolio vs Case Studies — clarify the difference
Visitors see two nav items that sound like the same thing. Either:
- **Merge** into one "Work" page with a toggle: *Case studies* (deep dives) / *All projects* (gallery), or
- Keep both, but label clearly: "Work" (case studies) and "Archive" / "Playground" (portfolio gallery).

### Curate harder
- Quality over quantity: a portfolio of 12 great projects beats 40 mixed ones. Hide old/weak/template-looking projects (especially early agency work from 2021).
- Order by relevance to your positioning: AI SaaS and mobile first.

### Each card
- Consistent image ratio and mockup style (same device frames, same background colour). Inconsistent screenshots are the #1 thing that makes portfolios look amateur.
- Show: title, category, one-line outcome, year, tech chips (max 3), and a badge "Case study" when one exists.
- Live link should open in a new tab with `rel="noopener noreferrer"` and be checked regularly — **dead client sites hurt credibility**; mark discontinued projects as "Archived".

### Modal
- Make every project also have a shareable URL (`/portfolio?project=slug` or `/portfolio/[slug]`) so you can send one project to a lead and so Google can index it.

### Empty/loading states
- If Sanity returns nothing, show a friendly fallback, not an empty grid.

### SEO
- Add `CollectionPage` / `ItemList` JSON-LD.
- Image `alt` text should describe the project ("RapidRent property dashboard on desktop"), not just the title.
