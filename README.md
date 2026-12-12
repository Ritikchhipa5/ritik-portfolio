# ritikchhipa.xyz

Website of **Ritik Chhipa** — SaaS, Web & Mobile Apps · AI Agents & Automation.

Live: [www.ritikchhipa.xyz](https://www.ritikchhipa.xyz)

## Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS 4, shadcn/ui (Radix), Framer Motion, Lenis smooth scroll
- **Content:** Sanity CMS (embedded Studio at `/studio`) for portfolio, case studies, blog posts and site images
- **Email:** Resend (contact form, `app/api/contact`)
- **Analytics:** Google Analytics 4

## Project structure

```
app/
  (website)/          Public pages: home, case studies, portfolio, blog, contact, resume
    (components)/     Home page sections and shared page components
  api/contact/        Contact form endpoint (Resend)
  studio/             Sanity Studio
  layout.tsx          Fonts, metadata, structured data, analytics
  sitemap.ts          Sitemap (pages, case studies, blog posts from Sanity)
  robots.ts
api/                  Sanity queries used by pages
components/           Header, footer, UI components
lib/brand.ts          Brand source of truth: name, tagline, email, links, numbers
lib/constant.ts       Navigation links
sanity/               Sanity schemas, client and config
docs/brand/           Brand guide and site audit
```

## Brand

All names, numbers and links come from `lib/brand.ts`. Change them there, not in components. The full brand guide (voice, colours, typography, logo rules) is in [`docs/brand/brand-guide.md`](docs/brand/brand-guide.md).

## Getting started

```bash
npm install
# create .env with the variables below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The CMS is at [http://localhost:3000/studio](http://localhost:3000/studio).

### Environment variables

| Variable | Used for |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project |
| `NEXT_PUBLIC_SANITY_DATASET` | Sanity dataset |
| `NEXT_PUBLIC_SANITY_API_VERSION` | Sanity API version |
| `SANITY_API_READ_TOKEN` | Live content |
| `SANITY_WRITE_TOKEN` | Seed scripts |
| `RESEND_API_KEY` | Contact form emails |
| `CONTACT_FROM_EMAIL` | Sender address for contact form emails (use `work@ritikchhipa.xyz`) |
| `CONTACT_TO_EMAIL` | Where contact form messages are delivered |

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run seed` | Seed case studies into Sanity |
| `npm run seed:blog` | Seed blog posts into Sanity |

## Deployment

Any Next.js host works (e.g. Vercel). Set the environment variables above in the host's settings.
