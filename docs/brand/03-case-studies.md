# 03 — Case Studies (`/case-studies`, `/case-studies/[slug]`)

Files: `app/(website)/case-studies/page.tsx`, `client.tsx`, `[slug]/page.tsx`, `[slug]/client.tsx`, `data/case-studies.ts`, `sanity/schemaTypes/caseStudyType.ts`.

Current case studies: RapidRent (PropTech MVP), Kali (Wellness), Molar (Dental SaaS), Tamice (Korean travel agency).

Case studies are the **most valuable pages on the site** — they're what convinces a founder to pay. Invest here before anything else.

## What's good
- Dedicated pages with their own metadata and canonical URLs, included in the sitemap.
- Content is in Sanity, with a seed script.

## Problems & fixes

### Listing page
- Cards have no cover image (same as the home section). Add a hero screenshot/mockup per study.
- Add filters/tags by industry (PropTech, HealthTech, Travel) and type (SaaS, Mobile, MVP) once you have 6+.
- Each card should show **one result metric** ("MVP in 5 weeks", "40% faster bookings").

### Detail page — recommended structure

Use the same structure for every case study:

1. **Header:** project name, client, industry, year, your role, team size, duration, live link / App Store link.
2. **Hero visual:** device mockup (desktop + mobile).
3. **TL;DR results** box — 3 numbers (users, revenue, time to launch, performance, rating).
4. **The challenge** — the client's business problem in 2–3 sentences, not the tech.
5. **The approach** — key decisions and why (architecture, design choices, trade-offs).
6. **What I built** — features with screenshots; a short screen recording/GIF.
7. **Tech stack** — chips.
8. **Results** — numbers + client quote with name and photo.
9. **Next case study** link + **CTA**: "Building something similar? Book a call."

### Credibility
- Ask each client for permission to show their name/logo, and a 1–2 line quote for their case study.
- If you can't share numbers, share qualitative outcomes ("Raised seed round after launch", "Now used by 30 clinics").
- `client: "Isaac · PropTech MVP"` — a first name alone looks anonymous. Use company name + founder's full name if permitted.

### SEO
- Add `CreativeWork` (or `Article`) JSON-LD and `BreadcrumbList` to each detail page.
- Per-study OG image via `app/(website)/case-studies/[slug]/opengraph-image.tsx` (`next/og`) with the project name + result on the brand template.
- Title pattern: `RapidRent — PropTech MVP built in 6 weeks | Ritik Chhipa`.

### Content
- Target **6 case studies**, covering each service: AI SaaS, mobile app, MVP, web3 (only if you still want that work), design-led project.
- One should be an **AI** case study — your headline is "AI SaaS", but none of the four listed projects is obviously AI.
