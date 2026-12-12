# 07 — Resume (`/resume`)

Files: `app/(website)/resume/page.tsx`, `resume-client.tsx`.

Current page: repeats the hero ("Hi I'm Ritik / Software developer" + hero line) over animated background lines, and a "My Resume" button that opens a Google Drive preview in a modal with a Download badge.

## Problems & fixes

- **No metadata.** The page inherits the home title/description and canonical — so Google sees it as a duplicate of `/`. Add:
  ```ts
  export const metadata = {
    title: "Resume",
    description: "Resume of Ritik Chhipa — SaaS, web & mobile apps with AI agents & automation. 5+ years, 50+ products shipped.",
    alternates: { canonical: "https://www.ritikchhipa.xyz/resume" },
  };
  ```
- **The page is empty without a click.** Render the resume as an HTML page: summary, experience, selected projects, skills, education, certifications. Recruiters scan; Google indexes; it works on every phone. Keep **Download PDF** as a prominent button.
- **Google Drive preview** inside the site looks borrowed. Serve the PDF from Sanity (you already support `resumeUrl`) and drop the Drive fallback once uploaded. Name the file `Ritik-Chhipa-Resume-2026.pdf`.
- The **PDF design** should use the same fonts, lime accent and monogram as the site — the resume is a brand asset too.
- Add "Last updated: Dec 2026" so it doesn't look abandoned.
- Add a print stylesheet (`@media print`) so the HTML resume prints cleanly.
- Fire a GA4 `resume_download` event.
- Consider whether the resume should be in the main nav at all: it targets employers, while the rest of the site targets clients. Put it in the footer and on About instead (see 01).
