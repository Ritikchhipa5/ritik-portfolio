import type { MetadataRoute } from "next";
import { BRAND } from "@/lib/brand";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Sanity Studio (CMS admin) and API routes are not for search results.
      disallow: ["/studio", "/api/"],
    },
    sitemap: `${BRAND.url}/sitemap.xml`,
  };
}
