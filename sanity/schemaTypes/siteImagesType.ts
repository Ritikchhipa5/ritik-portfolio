import { ImagesIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

// Single "Site Images" document. Images uploaded here are served from
// Sanity's CDN, resized and converted to WebP/AVIF automatically.
// Any field left empty falls back to the image bundled in the repo.

const imageField = (name: string, title: string, description: string) =>
  defineField({
    name,
    title,
    description,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
      }),
    ],
  });

export const siteImagesType = defineType({
  name: "siteImages",
  title: "Site Images",
  type: "document",
  icon: ImagesIcon,
  fields: [
    imageField(
      "heroImage",
      "Hero image",
      "Main photo on the home page hero and the About section. Transparent PNG works best."
    ),
    imageField(
      "teamRitik",
      "Team — Ritik",
      "Photo for Ritik's card in the Team section."
    ),
    imageField(
      "teamAngelina",
      "Team — Angelina",
      "Photo for Angelina's card in the Team section."
    ),
    imageField(
      "ogImage",
      "Social share image",
      "Preview image shown when the site is shared on LinkedIn, X, WhatsApp, etc. Use 1200 × 630."
    ),
    imageField(
      "processScreen",
      "Process section screenshot",
      "Screen shown in the \"Design\" card of the Project Workflow section on the home page. Transparent PNG works best."
    ),
    defineField({
      name: "resume",
      title: "Resume (PDF)",
      description:
        "Downloaded from the /resume page's Download button. Upload a new PDF here to replace it.",
      type: "file",
      options: { accept: "application/pdf" },
    }),
  ],
  preview: {
    prepare: () => ({ title: "Site Images" }),
  },
});
