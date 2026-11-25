import type { MetadataRoute } from "next";
import { jobs } from "@/content/site";
import { siteUrl } from "@/lib";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/jobs/` },
    ...jobs.map((job) => ({ url: `${siteUrl}/jobs/${job.slug}/` })),
  ];
}
