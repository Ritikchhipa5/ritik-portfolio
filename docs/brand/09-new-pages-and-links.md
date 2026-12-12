# 09 — New pages, links & ideas

## Pages to add (in priority order)

### 1. `/about` — dedicated About page
Move "Who am I", the experience list and the intro video here from `/contact`.
- Professional photo, your story in 3 short paragraphs (where you started, what you do now, who you help).
- Timeline (2021 → today), with EPICVision lead role first.
- How you work / values (async-friendly, weekly demos, fixed quotes).
- Tools & setup, "Currently": what you're building/learning.
- Fun personal touch: location (India, works with US/UK/EU time zones), hobbies — people hire people.
- Links: Resume download, LinkedIn, GitHub. CTA at the bottom.

### 2. `/services` + one page per service
Highest SEO and conversion value. Each page targets one search intent:
- `/services/ai-saas-development`
- `/services/mvp-development`
- `/services/mobile-app-development` (React Native)
- `/services/ai-integration` (OpenAI / Claude / agents)
- `/services/ui-ux-design`

Each page: who it's for → problems you solve → what's included → process & timeline → **starting price** → related case study → FAQ → CTA. Link the home Services cards to them.

### 3. `/pricing` or "Packages" (or a section on each service page)
Productised offers make you look established and pre-qualify leads:

| Package | Example |
|---|---|
| Discovery sprint | 1 week · scope, architecture, clickable prototype · fixed price |
| MVP build | 4–6 weeks · design + web/mobile app + launch · from $X |
| Monthly retainer | ongoing features, maintenance, support · $X/month |

### 4. `/work/[slug]` unification
See 04: one "Work" area with case studies and an archive.

### 5. `/testimonials` (or "Wall of love")
All reviews with name, company, country, source link (Upwork / LinkedIn / Clutch) and videos.

### 6. `/uses`
Your hardware, editor, AI tools, stack. Popular with developers, easy SEO, shows taste.

### 7. `/now`
What you're working on this month and your availability ("Booking projects from February 2027"). Two minutes to update; makes the site feel alive.

### 8. `/apps/sudoku` (and `/apps`)
Product page for your own app (see 08). Owning a shipped product is a strong brand signal.

### 9. Lead magnet
A free downloadable: "MVP Launch Checklist" or "AI SaaS cost estimator" (a small interactive calculator page). Collect emails → newsletter. This is also something people share.

### 10. `/privacy`
See 08.

## Profiles & links to create or fix

| Platform | Why | Action |
|---|---|---|
| **Work email** | Trust | **work@ritikchhipa.xyz** is set up. Use it everywhere public (site, forms, invoices, LinkedIn, Upwork) and remove the Gmail from the site |
| **Domain `ritikchhipa.xyz`** | Primary domain, matches Instagram | Keep it as primary. Optional: buy `ritikchhipa.com` only to redirect it to `.xyz`, so nobody else takes it |
| **Google Business Profile** | Local + brand search panel | Create as a service-area business |
| **Clutch.co / GoodFirms** | Agency-style review sites that clients check | Create profile, ask 3 past clients for reviews |
| **LinkedIn** | Main channel for founders | Same headline as 00; Featured section with 3 case studies; post weekly; enable "Services" page (you have one — link it on the site) |
| **GitHub** | Proof for technical buyers | Profile README with the same bio, pinned repos with good READMEs (this portfolio repo, a template, an open-source tool) |
| **Instagram @ritikchhipa.xyz** | Visual proof (mockups, Reels); handle matches the domain | Set up as in brand-guide §8; link to ritikchhipa.xyz |
| **X / Twitter** | Build-in-public audience | Same handle/photo/bio; share builds and lessons |
| **Dribbble / Behance** | Design credibility (for Angelina or shared studio) | Post case study visuals |
| **Product Hunt / Indie Hackers** | Launch your own products (Sudoku, a template) | Maker profile linking to the site |
| **dev.to / Hashnode / Medium** | Blog distribution | Cross-post with canonical URL back to your site |
| **YouTube** | You already have an intro video | Short build-walkthroughs of case studies |
| **Calendly** | Conversion | Rename event to "30-min project call", add your logo/colours, intake questions |
| **Upwork / LinkedIn** | Consistency | Same photo, headline and portfolio items as the site |

Drop or hide from the site: **Fiverr** (signals budget work) and **Telegram**. Keep **Instagram @ritikchhipa.xyz**: it is a brand account.

## Brand assets to make

- Monogram logo (SVG) + favicon set + PWA icons
- OG image template (and per-page via `next/og`)
- Email signature (photo, title, site, Calendly)
- Proposal template, invoice template, contract/SOW template — same fonts & colours
- One-page **capabilities PDF** to attach to cold emails
- Case-study mockup template (Figma) so every project screenshot looks consistent
- 2–3 professional photos (headshot, working, casual)

## Ideas that make the site memorable (pick one or two)

- **"Estimate my project"** interactive tool: pick platform, features, AI, design → rough price range and timeline → "Get an exact quote". Great lead generator, uses your budget ranges.
- **Live availability indicator** fed from Sanity ("2 slots open for January").
- **AI assistant on the site** trained on your case studies ("Ask about my work") — on-brand proof that you build AI products. Keep it small and fast.
- **Command menu (⌘K)** to jump to pages/projects — you already have `cmdk` installed.
- **Changelog / "Shipped" feed** of recent launches.
