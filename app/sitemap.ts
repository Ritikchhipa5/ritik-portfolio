import type { MetadataRoute } from "next";
import { getSitemapDocs } from "@/api/portfolio";
import { BRAND } from "@/lib/brand";

const BASE_URL = BRAND.url;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { caseStudies, posts } = await getSitemapDocs().catch(() => ({
    caseStudies: [],
    posts: [],
  }));

  // Listing pages change when their newest document changes.
  const newest = (docs: { updatedAt: string }[]) =>
    docs.length
      ? new Date(Math.max(...docs.map((d) => Date.parse(d.updatedAt))))
      : undefined;

  const caseStudyEntries: MetadataRoute.Sitemap = caseStudies.map((d) => ({
    url: `${BASE_URL}/case-studies/${d.slug}`,
    lastModified: new Date(d.updatedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = posts.map((d) => ({
    url: `${BASE_URL}/blogs/${d.slug}`,
    lastModified: new Date(d.updatedAt),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [
    {
      url: BASE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${BASE_URL}/portfolio`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/case-studies`,
      lastModified: newest(caseStudies),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...caseStudyEntries,
    {
      url: `${BASE_URL}/contact`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/blogs`,
      lastModified: newest(posts),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...postEntries,
    {
      url: `${BASE_URL}/resume`,
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
}
