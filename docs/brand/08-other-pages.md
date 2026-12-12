# 08 — Other pages

## 404 (`app/not-found.tsx`)
- Already nice: logo, message, links to all routes.
- Add a search-friendly suggestion: "Looking for my work? → Case studies" and a CTA "Book a call".
- Make sure it returns status 404 (Next does this by default for `not-found`).

## Sudoku privacy policy (`app/apps/sudoku/privacy/page.tsx`)
- Good to have for the App Store / Play Store.
- It sits on your portfolio domain but nothing links to it. Turn it into a proper **product page**: `/apps/sudoku` with screenshots, App Store / Play Store badges and a link to the privacy page. Shipping your own app is great proof — show it off and add it to the portfolio as a case study.
- Add an `/apps` index if you plan more apps.

## Sanity Studio (`/studio`)
- Make sure it's excluded from indexing: add `disallow: "/studio"` to `app/robots.ts` and a `robots: { index: false }` in its metadata. Right now `robots.ts` disallows `/private/`, which doesn't exist.

## Site-wide legal pages (missing)
For UK/EU clients and for running GA4 you should have:
- `/privacy` — what the contact form and analytics collect.
- `/terms` (optional) — or include payment and IP terms in your proposals instead.
Link both in the footer.
