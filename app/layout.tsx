import { DM_Sans, Inter, Newsreader } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { SanityLive } from "@/sanity/lib/live";
import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
import { BRAND } from "@/lib/brand";

// All three are variable fonts: leaving out `weight` loads one file per
// style that covers every weight (200–800), instead of one file per weight.
const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["italic", "normal"],
});

// DM Sans is never set in italic, so skip downloading its italic file.
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  style: ["normal"],
});

// Inter is only used for small text and the footer: don't preload it, so it
// doesn't compete with the hero image and headline fonts on first load.
const inter = Inter({
  variable: "--font-inter",
  preload: false,
  subsets: ["latin"],
  style: ["italic", "normal"],
});

const BASE_URL = BRAND.url;

const SITE_TITLE = `${BRAND.name} — ${BRAND.descriptor}`;
const SITE_DESCRIPTION = `${BRAND.pitch} ${BRAND.stats.years} years, ${BRAND.stats.products} products, Top Rated on Upwork with ${BRAND.stats.jobSuccess} Job Success. Clients in the ${BRAND.regionsShort}.`;
const SHORT_DESCRIPTION = `${BRAND.descriptor}. ${BRAND.stats.years} years, ${BRAND.stats.products} products, Top Rated on Upwork.`;

const staticMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${BRAND.name}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    BRAND.name,
    "AI agents",
    "AI automation",
    "SaaS development",
    "web app development",
    "mobile app development",
    "MVP development",
    "React Native",
    "Next.js",
    "OpenAI and Claude integration",
  ],
  authors: [{ name: BRAND.name, url: BASE_URL }],
  creator: BRAND.name,
  publisher: BRAND.name,
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: BASE_URL,
    siteName: BRAND.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SHORT_DESCRIPTION,
    creator: "@ritikchhipa5",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// The share image comes from app/opengraph-image.tsx (and twitter-image.tsx),
// generated from lib/brand.ts.
export const metadata = staticMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the script below may add data-intro-seen.
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Logo intro plays once per visit: mark later page loads before
            first paint so the CSS hides it (see globals.css "Logo intro"). */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("intro-seen")){document.documentElement.setAttribute("data-intro-seen","")}else{sessionStorage.setItem("intro-seen","1")}}catch(e){}`,
          }}
        />
        <meta
          name="p:domain_verify"
          content="9f7382bead040ea073ec7ec56997bc6e"
        />
      </head>

      <body
        className={`${dmSans.variable} ${inter.variable} ${newsreader.variable} `}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: BRAND.name,
              url: BASE_URL,
              image: `${BASE_URL}/opengraph-image`,
              jobTitle: BRAND.role,
              description: SITE_DESCRIPTION,
              email: BRAND.email,
              telephone: "+919001586400",
              sameAs: [
                BRAND.social.linkedin,
                BRAND.social.upwork,
                BRAND.social.github,
                BRAND.social.x,
                BRAND.social.instagram,
                BRAND.social.whatsapp,
              ],
              knowsAbout: [
                "AI Agents",
                "AI Automation",
                "Workflow Automation",
                "LLM Integration",
                "RAG (Retrieval-Augmented Generation)",
                "OpenAI",
                "Claude",
                "SaaS Development",
                "MVP Development",
                "Mobile App Development",
                "React Native",
                "Next.js",
                "React",
                "Node.js",
                "NestJS",
                "TypeScript",
                "PostgreSQL",
                "MongoDB",
                "AWS",
                "UI/UX Design",
              ],
              hasOccupation: {
                "@type": "Occupation",
                name: BRAND.role,
                occupationLocation: BRAND.regions.map((name) => ({
                  "@type": "Place",
                  name,
                })),
              },
              makesOffer: {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: BRAND.descriptor,
                  description: BRAND.pitch,
                  provider: { "@type": "Organization", name: BRAND.teamName },
                  areaServed: BRAND.regions,
                },
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": `${BASE_URL}/#website`,
                  url: BASE_URL,
                  name: BRAND.name,
                  description: SITE_DESCRIPTION,
                  inLanguage: "en",
                },
                {
                  "@type": "ProfessionalService",
                  "@id": `${BASE_URL}/#service`,
                  name: BRAND.teamName,
                  url: BASE_URL,
                  email: BRAND.email,
                  description: BRAND.pitch,
                  slogan: BRAND.tagline,
                  image: `${BASE_URL}/opengraph-image`,
                  founder: { "@type": "Person", name: BRAND.name, url: BASE_URL },
                  areaServed: BRAND.regions,
                  serviceType: [
                    "AI Agents & Automation",
                    "MVP Development",
                    "SaaS Development",
                    "Mobile App Development",
                    "UI/UX Design",
                  ],
                  sameAs: Object.values(BRAND.social),
                },
              ],
            }),
          }}
        />
        {/* Analytics loads once the page is idle, so it never delays content. */}
        <Script
          strategy="lazyOnload"
          src="https://www.googletagmanager.com/gtag/js?id=G-TFKGWBDWZV"
        />

        <Script id="ga-init" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-TFKGWBDWZV');
          `}
        </Script>
        <>{children}</>
        <SanityLive />
        <Toaster />
      </body>
    </html>
  );
}
