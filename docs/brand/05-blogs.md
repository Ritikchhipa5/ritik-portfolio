# 05 — Blog (`/blogs`, `/blogs/[slug]`)

Files: `app/(website)/blogs/page.tsx`, `[slug]/page.tsx`, `(components)/blog/*`, Sanity `postType`, `authorType`, `categoryType`, `scripts/seed-blog-posts.mjs`.

## What's good
- Sanity-powered with authors and categories, metadata per post, "Keep reading" related posts, copy button for code.

## Problems & fixes

### URL & naming
- `/blogs` → `/blog` is the common convention (add a permanent redirect in `next.config.ts` so old links keep working). Nav label "Blogs" → "Blog".
- Heading "My Blog / Thoughts & Tutorials" → tie to positioning: "Notes on building AI products".

### SEO (big wins here)
- **Posts are not in `sitemap.ts`.** Add them with `lastModified` from `_updatedAt`.
- Add `BlogPosting` JSON-LD: headline, image, datePublished, dateModified, author (Person → your URL), publisher.
- Add `BreadcrumbList`.
- Per-post OG images via `opengraph-image.tsx`.
- Show **published and updated dates** and **reading time** on each post.
- Add an RSS feed (`/blog/rss.xml`) — dev audiences and aggregators use it.

### Content strategy
A blog brings clients only if it answers what *clients* search for, not just developers. Mix:

| Type | Examples |
|---|---|
| Client-facing (lead gen) | "How much does it cost to build an AI SaaS MVP in 2027?", "React Native vs Flutter for startups", "How to hire a freelance developer without getting burned" |
| Build-in-public / proof | "How I built RapidRent's booking engine in 6 weeks", "Lessons from shipping 50 products" |
| Technical (authority) | "Streaming OpenAI/Claude responses in Next.js", "Multi-tenant auth in NestJS" |

- Aim for 2 posts/month, consistently. 10 good posts beat 40 thin ones.
- End every post with a CTA box: "Building something like this? Book a free 30-min call."
- Cross-post to dev.to / Hashnode / Medium with `canonical_url` pointing back to your site, and share on LinkedIn.

### Author box
- Every post should end with your photo, one-line bio (from 00), and links. Builds the personal brand on every page.

### Newsletter
- Add an email signup at the end of posts (Resend audiences, Buttondown, or ConvertKit). An email list is the brand asset you own.
