# 10 — Action plan

Tick these off in order. Each item points to the doc with details.

## Week 1 — Quick wins (mostly copy & config, < 1 day of code)

- [ ] Write final positioning, one-liners, and I-vs-we decision (00 §1–2). Direction: **brand = your name, no title; descriptor "SaaS, Web & Mobile Apps · AI Agents & Automation"; "Ritik Chhipa & Team" for the team**
- [ ] Update the LinkedIn headline and the site hero to the same wording (00 §1)
- [ ] Make "AI Agents & Automation" service #1; add an AI row to the tech stack, listing only tools you use (00 §1, 02)
- [ ] Change "4+ years" → "5+ years"; mention "Lead Developer" on the home page (00 §3)
- [ ] Create `lib/brand.ts` single source of truth; update hero, stats, metadata, manifest, llms.txt (00 §3, 01)
- [ ] Fix hero placeholders `@shadcn` / `@maxleiter` / `@evilrabbit` / `CN LR ER` (02)
- [ ] Fix hero `h1`/`h2` and headline grammar (02)
- [ ] Remove `$25/hour` from JSON-LD (01)
- [ ] Remove AdSense meta + `ads.txt` if not running ads; delete root `ads.txt` duplicate (01)
- [ ] Remove dead "Learn more" `#` links in Process (02)
- [ ] Name or remove the two anonymous client logos (02)
- [ ] Fix testimonial roles (Ashley "-"), duplicated avatars, add companies/countries (02)
- [ ] Remove "Photo coming soon" — add Angelina's photo + link (02)
- [ ] Add metadata to `/resume` (07)
- [ ] Add blog posts to sitemap; use `_updatedAt` for `lastModified` (01, 05)
- [ ] `robots.ts`: disallow `/studio` (08)
- [ ] Decorative images `alt=""`; "Hi I'm" → "Hi, I'm"; "My Goal!" → "My goal" (01, 02)
- [ ] Remove Fiverr and Telegram from the social dock; change the Instagram link to `instagram.com/ritikchhipa.xyz` (00 §6)

## Weeks 2–3 — Structure & trust

- [ ] Use `work@ritikchhipa.xyz` everywhere public; replace the Gmail in `app/layout.tsx` and `llms.txt`; send the contact form from it (Resend) + auto-reply to leads (00, 06)
- [ ] Keep `ritikchhipa.xyz` as primary. Optional: buy `ritikchhipa.com` only to redirect it to `.xyz` (00, 09)
- [ ] New `/about` page; move Who-am-I + video there; update nav (09, 01)
- [ ] Contact page: form inline, Calendly inline, "what happens next", replace Upwork screenshot with badge (06)
- [ ] Intro animation once per session + reduced motion; sound opt-in (01)
- [ ] Merge Portfolio + Case Studies on home into "Selected work" with images & result metrics (02, 03)
- [ ] Reorder home sections (02)
- [ ] Add JSON-LD: FAQPage, BlogPosting, BreadcrumbList, case-study CreativeWork, WebSite/ProfessionalService (01, 03, 05)
- [ ] Per-page OG images with `next/og` (00 §4, 03, 05)
- [ ] GA4 conversion events + Search Console (01)
- [ ] `/privacy` page + footer © line + email (08, 01)

## Month 2 — Content & brand assets

- [ ] Monogram logo, favicon/PWA icons, consistent photo set (00 §4)
- [ ] Tighten palette to tokens; drop Inter; limit accent colours (00 §4)
- [ ] Rewrite all 4 case studies with the standard structure + client quotes + numbers (03)
- [ ] Add 2 new case studies, at least one AI agent / automation project with a result number (03)
- [ ] `/services/ai-agents-automation` page (09)
- [ ] Small "Ask about my work" AI agent on the site as live proof (09)
- [ ] `/services` + 5 service pages with starting prices (09)
- [ ] HTML resume + branded PDF (07)
- [ ] `/apps/sudoku` product page (08)
- [ ] Rename `/blogs` → `/blog` with redirect; author box; RSS; newsletter signup (05)
- [ ] Update Upwork, LinkedIn, GitHub, X with the same photo/headline/bio (00 §6, 09)

## Ongoing

- [ ] 2 blog posts per month, cross-posted with canonical links (05)
- [ ] 1 LinkedIn post per week (a build, a lesson, a result)
- [ ] Ask every finished client for a testimonial + logo permission + Clutch review
- [ ] Update `/now` and availability monthly
- [ ] Quarterly: check every live project link in the portfolio; Lighthouse ≥ 90 on all pages
