# 02 — Home (`/`)

File: `app/(website)/page.tsx` and `app/(website)/(components)/*`.

## Current order (15 sections)

Hero → Client logos → My Goal → Services → Tech stack → Statement band → Portfolio → Case studies → What I bring → Why choose me → Team → Process → Testimonials → Blog → FAQ → (Footer)

That is long, and the **proof** (case studies, testimonials) comes late, after three "about me" style sections. Clients decide in seconds; put evidence early.

## Recommended order (11 sections)

1. **Hero** — who you help, the outcome, one CTA, proof line
2. **Client logos**
3. **Selected work** — merge Portfolio + Case Studies: 3 featured case studies with a result number each
4. **Services** (what I build) — each card links to a service page
5. **Testimonials** — moved up
6. **Process** (how we'll work) — with timelines
7. **Why me + stats**
8. **Tech stack** (shorter)
9. **About teaser** — photo + 2 lines + "More about me" (replaces My Goal, What I bring, Team)
10. **Blog** (latest 3)
11. **FAQ** → **Footer CTA**

Keep the Statement band if you love it, but it's a full-screen-height scroll section that delays the content after it — consider halving its height or placing it right before the footer as the closing CTA.

## Section-by-section notes

### Hero (`hero-section.tsx`)
- **Template leftovers (fix first):** avatar `alt="@shadcn"`, `"@maxleiter"`, `"@evilrabbit"` with fallbacks `CN`, `LR`, `ER`. Anyone who inspects or uses a screen reader will hear these. Use real client initials/photos (with permission) or remove the avatar stack and use the Upwork "Top Rated · 100% JSS" badge instead.
- `h1` is "Hi I'm Ritik" (missing comma) and `h2` is "Software developer". The `h1` is the most important SEO text on the page and contains no role or keyword. → `h1`: "Ritik Chhipa — AI SaaS & mobile app developer"; or keep "Hi, I'm Ritik" visually large but make the role part of the same `h1`.
- Headline copy "Building premium, scalable products with me." is broken grammar → "I help founders launch premium, scalable web and mobile products — fast."
- "Available for new projects" badge appears twice (in `Headline` and `MiddleSection`) — check it's not visible twice at some breakpoints.
- Only one CTA ("Book a Call" → `/contact`). Make it go straight to Calendly, and add a secondary "See my work" link.
- Hero image `alt="Ritik"` → "Ritik Chhipa". The faded overlay image also has `alt="Ritik"` → `alt=""`.

### Client logos (`client-logos.tsx`)
- Two logos are `logo-1.svg` and `logo-5.svg` with `alt="Client"`. Name them, or remove them; anonymous logos weaken the row.
- Label "Trusted by clients worldwide" → "Trusted by founders at" (more specific).
- Make each logo link to its case study when one exists.

### My Goal (`my-goal.tsx`)
- "My Goal!" with an exclamation mark reads informal. The statement itself is generic ("Empowering brands and startups…").
- **Merge** with "What I bring" — two consecutive big animated-text manifesto sections say the same thing.

### Services (`work-with-me.tsx`)
- Good: 5 clear services + CTA card. Section label "Services / What I build" is good.
- Add for each: **who it's for, typical timeline, "from $X"**, and a link to a dedicated service page (see 09). That converts much better than a description.

### Tech stack (`technology-section.tsx`)
- 38 logos in three marquees. Clients don't buy logos; this is the least persuasive section. Keep one marquee row, or group by Frontend / Backend / Mobile / AI / Cloud.
- **AI tools are missing** from the list even though AI is your headline: add OpenAI, Anthropic/Claude, LangChain/Vercel AI SDK, Pinecone/pgvector.
- Canva next to Figma lowers the bar — remove Canva. Netlify + Vercel + GitLab + SQLite add noise.

### Statement band (`statement-band.tsx`)
- Nicely made. "A team you can trust" conflicts with "I" positioning. `aria-label="Why clients hire us"` → align.

### Portfolio (`portfolio.tsx`) and Case studies (`case-studies-section*.tsx`)
- Two separate work sections back-to-back. Merge into one **Selected work** section: 3–4 cards, each with a project image, client, one-line result ("Launched in 6 weeks · 2k users in month 1") and "Read case study".
- Case-study cards have no image. Add a cover image — work sells visually.

### What I bring (`what-i-bring.tsx`)
- Black card with chips. Merge into About teaser (see above). "Web3 / Solidity" chip conflicts with AI positioning.

### Why choose me (`why-choose-me.tsx`)
- Stats: see 00 §3 — "100% Satisfaction" → "100% Job Success (Upwork)"; "4+ years" → check; "50+ Projects" vs hero "50+ clients".
- "No spaghetti. Every project is documented, tested…" — only claim "tested" if you really do it on every project.

### Team (`team-section.tsx`)
- Two people in a 3-column grid with a CTA card filling the gap — works.
- Angelina: no LinkedIn/portfolio link, and the fallback shows "Photo coming soon". Never ship "coming soon" — add her photo and link (Dribbble/Behance/LinkedIn) or remove the card.
- Bio "zero compromises on quality" → replace with something concrete.
- Decide I vs we first (00 §2).

### Process (`process-section.tsx`)
- **All four "Learn more" buttons go to `#`** — dead links. Either remove the CTA or link to a `/process` section / service page.
- Add durations ("Discover · 2–3 days", "Design · 1 week"…) and what the client receives at each step (brief, Figma file, staging link, handover docs).
- The "Discover" card reuses the tech-stack marquee — a third appearance of the same logos. Use a simple discovery-call visual instead.

### Testimonials (`testimonials.tsx`)
- Avatars are reused (avatars[1] used twice) and likely not the real people → if they aren't real photos, use initials or company logos. Fake-looking avatars hurt trust more than none.
- Ashley's role is `"-"`. Add role + company + country for each ("Naren Santayana, CEO, Company — USA").
- Fix typos you're allowed to fix (or show quotes exactly as on Upwork and link to the profile): "hv", "managed to delivery", "he he helped".
- Add a **source link** ("Verified on Upwork ↗") and, best of all, 1–2 short **video testimonials**.
- Add `Review` / `AggregateRating` schema only if quotes are verifiable.

### Blog (`blog/blog-section.tsx`)
- Fine. Show 3 latest, with date and reading time.

### FAQ (`faq-section.tsx`)
- Good, honest content (pricing range is great for qualifying leads).
- Add: "Do you sign NDAs?", "Who owns the code?", "Do you offer maintenance after launch?", "How do payments work?", "What do you need from me to start?"
- Add `FAQPage` JSON-LD.
- Countries list here (US, UK, Europe) differs from metadata — align.
