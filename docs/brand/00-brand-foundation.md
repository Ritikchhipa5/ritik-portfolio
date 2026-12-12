# 00 — Brand Foundation

A brand is the same promise, said the same way, everywhere a client meets you: the site, Upwork, LinkedIn, GitHub, Instagram, your email signature, your invoices. This page records the decisions; [brand-guide.md](brand-guide.md) shows how to apply them.

## Decisions (December 2026)

| Topic | Decision |
|---|---|
| **Brand** | Your name: **Ritik Chhipa**. No job title next to it. |
| **Line under the name** | **SaaS, Web & Mobile Apps · AI Agents & Automation** |
| **Team** | Founder-led: you lead every project, with your team. Team name: **Ritik Chhipa & Team** |
| **"I" or "we"** | "I" for leadership and promises, "we" for delivery |
| **Role (only where a field needs one)** | Lead Developer |
| **Tagline** | AI-powered products, from MVP to launch. |
| **Domain** | **ritikchhipa.xyz** (primary, kept) |
| **Public email** | **work@ritikchhipa.xyz** (`ritikchhipa5@gmail.com` stays private) |
| **Handles** | `ritikchhipa.xyz` for the website + Instagram (**@ritikchhipa.xyz**); `ritikchhipa5` for LinkedIn, X, GitHub |
| **Regions** | Short: "US, UK, Europe, UAE, Russia and more". Full: US, UK, Canada, Europe, Germany, UAE, Saudi Arabia, Russia, Singapore, Australia, India |
| **Numbers** | 5+ years · 50+ products · 50+ clients · 100% Job Success (Upwork) · reply within 24h |
| **Source of truth in code** | `lib/brand.ts` ✅ created |

## 1. Positioning

### What the site says today (to be replaced)

| Where | What it calls you |
|---|---|
| `app/layout.tsx` title / OG | AI SaaS & Full-Stack Developer |
| Hero `h2` (`hero-section.tsx`) | Software developer |
| `app/manifest.ts` | Full-Stack & Mobile App Developer … Web3 developer |
| `public/llms.txt` | Full-Stack Developer, UI/UX Designer, and Mobile App Engineer … Blockchain / Web3 … Brand Identity |
| Team card | Software Engineer & Product Builder |
| Who-am-I experience | Web Developer → Full-stack/Blockchain → Web3 → Lead Developer |

A visitor can't tell what you are *best* at. All of these get replaced by your name and the one line under it.

### The angle

You build real products (SaaS, web, mobile) with AI agents and automation built in, from MVP to launch, and you lead a team that delivers them. That puts you ahead of two groups:
- Plain full-stack devs, who don't do AI.
- "AI automation" freelancers, who can't ship a full product.

### Brand line (site hero, `<title>`, Upwork, X, GitHub)

> **Ritik Chhipa — SaaS, Web & Mobile Apps · AI Agents & Automation**

### Your LinkedIn headline

Today:
> Lead Developer | 🤝 5+ Years of Experience | SaaS, Web & Mobile App Development | AI Agents & Automation | MVP Development | End-to-End Product Delivery

New (≤220 chars):
> Lead Developer · AI Agents & Automation · I help founders build and launch AI-powered SaaS, web & mobile apps — MVP to production · 5+ yrs · Top Rated on Upwork

Shorter alternative:
> Lead Developer | Building AI-powered SaaS & Mobile Apps | AI Agents & Automation | MVP → Launch | 5+ yrs

Why: AI moves to the front, the audience (founders) and outcome are stated, and the 🤝 / "Years of Experience" filler is gone.

### Website hero

> **Hi, I'm Ritik Chhipa.**
> I build SaaS, web and mobile apps with AI agents and automation, leading a small team from MVP to launch.
> [Book a call] [See my work]

### What to drop or demote
- **Supporting skills, not headline:** UI/UX, cloud, Web3. Keep them in case studies and the tech stack.
- **Web3:** remove it from the headline, manifest and llms.txt unless you actively want Web3 work.
- **Job titles** ("Software developer", "Full-stack developer", "Product engineer") next to your name.

### One-liners to reuse (identical across site, Upwork, LinkedIn, GitHub, X, Instagram)

| Length | Copy |
|---|---|
| 5 words | SaaS, mobile & AI, end to end |
| Tagline | AI-powered products, from MVP to launch. |
| 1 sentence | I build SaaS, web and mobile apps with AI agents and automation, leading a small team from MVP to launch. |
| Bio (50 words) | Ritik Chhipa is a Lead Developer with 5+ years of experience and 50+ products shipped for founders worldwide: the US, UK, Europe, UAE, Russia and more. With his team, he builds SaaS, web and mobile apps with AI agents and automation built in, end to end. Top Rated on Upwork with 100% Job Success. |

### Make the AI claim visible (your differentiator)

Right now nothing on the site proves "AI Agents & Automation". Add proof in these places:

| Where | What to add |
|---|---|
| Hero | "Ritik Chhipa" in the `h1`, "AI Agents & Automation" in the line under it |
| Services (`work-with-me.tsx`) | **AI Agents & Automation** as service #1: custom AI agents, workflow automation, RAG / chat-with-your-data, AI features inside existing apps |
| Tech stack (`technology-section.tsx`) | An **AI** row with only the tools you actually use, e.g. OpenAI, Claude (Anthropic), Vercel AI SDK, LangChain / LangGraph, MCP, pgvector / Pinecone, n8n / Make |
| Case studies | At least **one AI case study** with a number (e.g. "agent handles 70% of support tickets") |
| Blog | 1–2 posts a month on what you're building with the latest AI tools |
| `/services/ai-agents-automation` | A dedicated service page (see 09) |
| Metadata, JSON-LD `knowsAbout`, `llms.txt` | "AI Agents", "AI Automation", "LLM integration", "RAG" |
| A live demo | A small "Ask about my work" AI agent on the site (see 09) |

**Staying current is part of the brand.** Add a "Currently exploring" line on `/now` or About (e.g. "agentic workflows, MCP servers, voice agents") and update it monthly.

## 2. "I" and "we"

**Decided: founder-led personal brand.** The brand is your name, you lead every project, and your team helps deliver.

- **"I"** for leadership, relationship and promises: "I lead every project.", "I reply within 24 hours."
- **"We"** for delivery: "We've shipped 50+ products.", "Our designer builds your prototype."
- **Team as subject:** "Ritik Chhipa & Team".
- **First mention of the team** on any page: "I lead a small team of designers and engineers."

What the site says today, and what changes:

| Where | Today | Change |
|---|---|---|
| Why-choose-me | "One developer handles the full product" | "I lead your product end to end; my team covers design, web and mobile" |
| Team section | "We're a small, focused team" / "Who builds this" | Title "Ritik Chhipa & Team"; open with "I lead every project with a small team" |
| Footer | "Tell us what you're building" | OK under the rule (delivery = we), or "Tell me what you're building" |
| Statement band | "A team you can trust" | OK under the rule |

Full rules and examples: [brand-guide.md](brand-guide.md) §6.

## 3. One source of truth for numbers and claims

`lib/brand.ts` now holds the name, line under the name, email, handles, numbers and regions. Every page should read from it, so nothing drifts.

| Claim | Today on site | Use |
|---|---|---|
| Clients | "50+ happy clients" (hero), "Trusted by 50+ clients worldwide" (metadata) | 50+ clients |
| Products | "50+ Projects" (why-me) | 50+ products shipped |
| Satisfaction | "100% Satisfaction" (unverifiable) | 100% Job Success on Upwork, linked |
| Years | "4+ Years" (stats, team bio) | 5+ years |
| Seniority | "Lead Developer" only in Who-am-I | Show it in the hero or team card |
| Countries | Metadata: US, UK, Canada, Singapore, UAE. FAQ: US, UK, Europe. Why-me: US, UK, Europe, Asia | Short: "US, UK, Europe, UAE, Russia and more". Full list in page data and About |
| Speed | Why-me "MVPs within 2–4 weeks" vs FAQ "4–8 weeks" | One answer, e.g. "MVPs in 3–6 weeks" |
| Response | "reply within 24 hours" | Same wording in footer, FAQ and form toast |

## 4. Visual identity

What you already have (keep it — it's distinctive):

- **Colour:** lime (`#9ae600` theme, `lime-400`, `#EAFECF` hero bg, `#F4FFE6` band) on white, with black cards.
- **Type:** Newsreader italic (display) + DM Sans (body) + Inter (small text).
- **Motifs:** pill chips with coloured dots, serif-italic accent word, rounded 3xl cards.

What to tighten (exact tokens in [brand-guide.md](brand-guide.md) §7):

1. **Write the palette down** as tokens (`--brand`, `--brand-soft`, `--ink`, `--muted`) instead of scattered `lime-400`, `#a3e635`, `#84cc16`, `#9ae600`, `emerald-800`.
2. **Accent colours:** chips use seven colours. Limit to lime + 2 supporting colours.
3. **Two fonts, not three.** Drop Inter; use DM Sans for small text.
4. **Logo:** keep the name wordmark and add an **RC monogram** for favicon, social avatars (incl. Instagram), OG image, invoices and PWA icons (192px, 512px, apple-touch-icon).
5. **Photography:** one professional set (same light and background) for hero, team card, About, LinkedIn, Upwork, GitHub and Instagram.
6. **OG image:** one branded template, with per-page images via `next/og` for case studies and blog posts.

## 5. Voice & tone

- Confident, plain, founder-friendly. Short sentences. Outcomes before tech.
- No exclamation marks in headings ("My Goal!" → "My goal").
- Avoid vague superlatives ("premium", "pixel-perfect", "zero compromises") unless proven next to a number or a case study.
- Proofread: hero line "Building premium, scalable products with me." is replaced by the new hero above.

## 6. Consistent identity off-site

| Item | Today | Do |
|---|---|---|
| Handles | Website + Instagram: `ritikchhipa.xyz`. LinkedIn, X, GitHub: `ritikchhipa5`. Site still links Instagram to the old `chhiparitik5`. Fiverr: `rit9001586400` | Keep two handles: **`ritikchhipa.xyz`** (website, Instagram **@ritikchhipa.xyz**) and **`ritikchhipa5`** (LinkedIn, X, GitHub). No new variants. Update the site's Instagram link to `instagram.com/ritikchhipa.xyz`. Drop the Fiverr handle. |
| Email | `ritikchhipa5@gmail.com` shown publicly (JSON-LD in `app/layout.tsx`, `public/llms.txt`) | **`work@ritikchhipa.xyz`** as the only public email: site, contact form / Resend `from`, invoices, profiles. Keep the Gmail private. |
| Domain | `ritikchhipa.xyz` | **Keep as primary.** It matches Instagram, so name and domain work as one brand. Build trust with the work email, HTTPS, fast load times, and links from LinkedIn, Upwork, GitHub and Instagram. Optional: buy `ritikchhipa.com` only to redirect it to `.xyz`. |
| Phone | Public in JSON-LD and WhatsApp links | OK if intentional; consider a WhatsApp Business number instead of your personal one. |
| Profile photo & headline | Varies; LinkedIn mentions AI Agents & Automation but the site doesn't | Same photo and the same brand line (section 1) on Upwork, LinkedIn, GitHub, X, Instagram and the site hero. |
| Instagram | Personal-looking link on the site | **@ritikchhipa.xyz** is a brand account: name "Ritik Chhipa", bio with the line under the name, link to ritikchhipa.xyz (brand-guide §8). |
| Fiverr + Telegram | Linked in the social dock | Remove from the site. Fiverr signals lower-budget work. |
