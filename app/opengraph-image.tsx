import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { BRAND } from "@/lib/brand";

// Share image for LinkedIn, WhatsApp, X, Slack… (1200×630).
// Text and numbers come from lib/brand.ts, so it stays in step with the site.
export const alt = `${BRAND.name} — ${BRAND.descriptor}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const LIME = "#9AE600";
const LIME_TEXT = "#5EA500"; // readable lime for text on a light background
const BG = "#FAFAF7";
const PANEL = "#EAFECF";
const INK = "#0A0A0A";
const BODY = "#525252";
const MUTED = "#8A8A8A";
const LINE = "rgba(10,10,10,0.10)";

const asset = (file: string) => readFile(join(process.cwd(), "assets/og", file));

export default async function OpengraphImage() {
  const [newsreader, dmRegular, dmMedium, photo] = await Promise.all([
    asset("newsreader-light-italic.ttf"),
    asset("dm-sans-regular.ttf"),
    asset("dm-sans-medium.ttf"),
    asset("ritik.png"),
  ]);
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  // Descriptor "SaaS, Web & Mobile Apps · AI Agents & Automation" → two lines.
  const [what, ai] = BRAND.descriptor.split(" · ");

  const serif = {
    fontFamily: "Newsreader",
    fontStyle: "italic" as const,
    fontWeight: 300,
  };

  const stat = (value: string, label: string) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ ...serif, fontSize: 44, lineHeight: 1, color: INK }}>
        {value}
      </div>
      <div
        style={{
          fontSize: 15,
          letterSpacing: 2,
          textTransform: "uppercase",
          color: MUTED,
        }}
      >
        {label}
      </div>
    </div>
  );

  const divider = <div style={{ width: 1, height: 52, background: LINE }} />;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "DM Sans",
          background: BG,
        }}
      >
        {/* Photo panel */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            width: 440,
            height: 630,
            display: "flex",
            background: PANEL,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 70,
              top: 120,
              width: 380,
              height: 380,
              borderRadius: 999,
              background: LIME,
              opacity: 0.9,
            }}
          />
          <img
            src={photoSrc}
            width={440}
            height={569}
            alt=""
            style={{ position: "absolute", left: 10, bottom: 0, objectFit: "contain" }}
          />
        </div>

        {/* Text column */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "60px 0 56px 72px",
            width: 760,
            height: 630,
          }}
        >
          {/* Monogram + URL */}
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                ...serif,
                width: 48,
                height: 48,
                borderRadius: 999,
                background: INK,
                color: "#FFFFFF",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
              }}
            >
              RC
            </div>
            <div style={{ fontSize: 20, color: BODY, letterSpacing: 0.5 }}>
              {BRAND.url.replace(/^https?:\/\/(www\.)?/, "")}
            </div>
          </div>

          {/* Name + descriptor */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                ...serif,
                fontSize: 104,
                lineHeight: 1,
                letterSpacing: -2,
                color: INK,
              }}
            >
              {BRAND.name}
            </div>
            <div
              style={{
                width: 64,
                height: 3,
                background: LIME,
                marginTop: 30,
                marginBottom: 26,
              }}
            />
            <div style={{ fontSize: 32, fontWeight: 500, color: INK, lineHeight: 1.3 }}>
              {what}
            </div>
            <div style={{ fontSize: 32, fontWeight: 500, color: LIME_TEXT, lineHeight: 1.3 }}>
              {ai}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            {stat(BRAND.stats.years, "Years")}
            {divider}
            {stat(BRAND.stats.products, "Products")}
            {divider}
            {stat(BRAND.stats.jobSuccess, "Job Success")}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreader, style: "italic", weight: 300 },
        { name: "DM Sans", data: dmRegular, style: "normal", weight: 400 },
        { name: "DM Sans", data: dmMedium, style: "normal", weight: 500 },
      ],
    }
  );
}
