# Brand & Site Audit — ritikchhipa.xyz

Audit date: 2026-12-12. Based on a full read of the codebase (`app/`, `components/`, `lib/`, `public/`, Sanity schemas).

The site is technically strong: the motion design, Sanity CMS, case studies, contact form with Resend, and the SEO basics are already better than most freelancer portfolios. What holds it back from looking like a **brand** is *consistency*: the site describes you in five different ways, mixes "I" and "we", and has a few leftovers (template placeholders, dead links, ads code) that a careful client will notice.

## How to use these docs

| File | What it covers |
|---|---|
| [brand-guide.md](brand-guide.md) | **The brand guide**: name, title, story, voice, logo, colours, type, imagery, LinkedIn/Upwork/email templates |
| [00-brand-foundation.md](00-brand-foundation.md) | **Start here.** Positioning, name, voice, visual identity, one source of truth for numbers |
| [01-global-layout.md](01-global-layout.md) | Header, footer, intro animation, cursor, sounds, metadata, SEO, analytics, ads |
| [02-home.md](02-home.md) | `/` — section by section |
| [03-case-studies.md](03-case-studies.md) | `/case-studies` and `/case-studies/[slug]` |
| [04-portfolio.md](04-portfolio.md) | `/portfolio` |
| [05-blogs.md](05-blogs.md) | `/blogs` and `/blogs/[slug]` |
| [06-contact.md](06-contact.md) | `/contact` (also holds the About section today) |
| [07-resume.md](07-resume.md) | `/resume` |
| [08-other-pages.md](08-other-pages.md) | 404, `/apps/sudoku/privacy`, `/studio` |
| [09-new-pages-and-links.md](09-new-pages-and-links.md) | Pages to add, profiles/links to create, content ideas |
| [10-action-plan.md](10-action-plan.md) | Everything above as a prioritised checklist |

## The 10 most important fixes

1. **Pick one positioning line and use it everywhere.** Today: "AI SaaS & Full-Stack Developer" (metadata), "Software developer" (hero), "Full-Stack & Mobile App Developer" + Web3 (manifest), "Full-Stack Developer, UI/UX Designer, and Mobile App Engineer" (llms.txt). → see 00.
2. **Decide "I" or "we".** Most copy says "I", but the Team section, footer and statement band say "we/us/team". → see 00.
3. **Remove template leftovers in the hero**: avatar alts are `@shadcn`, `@maxleiter`, `@evilrabbit` with fallbacks `CN / LR / ER` (`hero-section.tsx:156-165`). → see 02.
4. **Remove the `$25/hour` in the JSON-LD schema** (`app/layout.tsx`, `estimatedSalary` + `offers.price`). Google can show it, and it contradicts your FAQ pricing of $3k–$15k projects. → see 01.
5. **Remove AdSense from the portfolio** (`google-adsense-account` meta + `public/ads.txt`) unless you actually run ads. Ads on a "hire me" site look cheap. Keep `app-ads.txt` if the Sudoku app uses AdMob. → see 01.
6. **Dead "Learn more" links** in the Process bento (`href: "#"` × 4). → see 02.
7. **Make the numbers agree**: "50+ clients" vs "50+ projects", "100% Satisfaction", "4+ years", the list of countries. → see 00.
8. **Give the resume page its own metadata and real content**; it currently inherits the home title and just repeats the hero. → see 07.
9. **Add missing SEO pieces**: blog posts are not in `sitemap.ts`; no `BlogPosting`, `FAQPage`, `BreadcrumbList` or case-study schema. → see 01, 05.
10. **Professional contact identity**: a custom-domain email (e.g. `hello@yourdomain`) instead of Gmail, and consider a `.com`/`.dev` domain alongside `.xyz`. → see 00, 09.
