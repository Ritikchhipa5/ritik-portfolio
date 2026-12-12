# 06 — Contact (`/contact`)

Files: `app/(website)/contact/page.tsx`, `calendly-button.tsx`, `components/contact/*`, `(components)/contact-form.tsx`, `(components)/who-am-i.tsx`, `(components)/dock-social.tsx`, `app/api/contact/route.ts`, `lib/email-templates.ts`.

Current content: "Hire Me" heading → social cards (LinkedIn, Upwork, WhatsApp, form dialog) → Calendly button → big Upwork profile screenshot → **Who am I** (`#about`) with experience list and social dock → YouTube intro video → FAQ.

## What's good
- Multiple ways to reach you, a real form (name, email, company, project type, budget, message) with Resend emails, a Calendly link, and an intro video. The budget field is great for qualifying leads.

## Problems & fixes

### The page does two jobs
It's both the Contact page and the About page (nav "About" → `/contact#about`). Move "Who am I", the experience list, and the video to a dedicated **`/about`** page (see 09). Contact should be short and focused on one action.

### Recommended layout
1. Heading: "Let's build your product" + one line: "Tell me about your project — I reply within 24 hours."
2. **Two columns:** left = the form, visible on the page (not hidden in a dialog); right = "Prefer to talk? Book a 30-min call" (Calendly **embedded inline**), email, WhatsApp, and "Typical projects start at $3k".
3. "What happens next": 1) I reply in 24h → 2) 30-min call → 3) proposal & fixed quote in 48h → 4) kickoff.
4. A small proof strip: Upwork Top Rated badge, 2 short testimonials, client logos.
5. FAQ (pricing, NDA, ownership).

### Specific issues
- **Form is hidden behind a "Send me a message" dialog.** Put it on the page; every click you remove increases leads.
- **Upwork profile screenshot** (`/upwork-profile.png`) as a big image: screenshots of other sites go stale and look like filler. Replace with a compact badge: "Top Rated · 100% Job Success · N reviews → View on Upwork".
- **Calendly**: `calendly-button.tsx` uses `router.push` to an external URL. Use a normal `<a target="_blank">` or embed the Calendly inline widget. Rename the event to something clear: "30-min project call".
- **YouTube embed** loads ~1 MB of YouTube JS on page load. Use a click-to-load facade (`lite-youtube-embed` or a thumbnail + play button). Also re-check that the video matches today's positioning.
- **Social dock** in Who-am-I has 8 links (Resume, GitHub, LinkedIn, X, Instagram, Telegram, Upwork, Fiverr). For a hire page keep 4: Email, LinkedIn, GitHub, Upwork. Drop Fiverr (see 00) and personal Instagram unless it's a work account.
- **Experience list**: "Full-stack/Blockchain", "Web3 Full Stack and Mobile" — align role names with your positioning; add one line of impact per role. "EPICVision — Lead Developer 2025–Present" is your strongest line; lead with it (reverse chronological).
- **Form email**: send from `hello@yourdomain` (Resend verified domain), and send the lead an **auto-reply** ("Thanks — here's what happens next + my Calendly link").
- Add spam protection (honeypot field or Cloudflare Turnstile) to `app/api/contact/route.ts`, and fire a GA4 `generate_lead` event on success.
- Success toast says "I'll get back to you within 24 hours" — good, keep that exact promise everywhere.

### Metadata
- Title "Hire Me — Work with Ritik Chhipa" is good. Description mentions "free consultation" — make sure the page literally offers a "free 30-min consultation".
