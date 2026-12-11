import { sanityFetch } from "@/sanity/lib/live";
import { urlFor } from "@/sanity/lib/image";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";

type SiteImageKey =
  | "heroImage"
  | "teamRitik"
  | "teamAngelina"
  | "ogImage"
  | "processScreen";

type SiteImagesDoc = Partial<
  Record<SiteImageKey, SanityImageSource & { asset?: unknown }>
> & { resumeUrl?: string };

async function getSiteImagesDoc(): Promise<SiteImagesDoc | null> {
  try {
    const { data } = await sanityFetch({
      query: `*[_id == "siteImages"][0]{ heroImage, teamRitik, teamAngelina, ogImage, processScreen, "resumeUrl": resume.asset->url }`,
      stega: false,
    });
    return data ?? null;
  } catch {
    // Never break the page over images — callers fall back to local files.
    return null;
  }
}

/**
 * Returns CDN URLs for the images uploaded in Studio → Site Images.
 * Each value is undefined when nothing was uploaded, so callers can fall back.
 */
export async function getSiteImages() {
  const doc = await getSiteImagesDoc();

  const build = (key: SiteImageKey, width: number, height?: number) => {
    const img = doc?.[key];
    if (!img?.asset) return undefined;
    let b = urlFor(img).width(width).auto("format").quality(80);
    if (height) b = b.height(height).fit("crop");
    return b.url();
  };

  return {
    heroImage: build("heroImage", 1200),
    teamRitik: build("teamRitik", 900),
    teamAngelina: build("teamAngelina", 900),
    ogImage: build("ogImage", 1200, 630),
    processScreen: build("processScreen", 1600),
    resumeUrl: doc?.resumeUrl ?? undefined,
  };
}
