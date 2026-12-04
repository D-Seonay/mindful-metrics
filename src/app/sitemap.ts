import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { TESTS } from "@/lib/tests";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    ...TESTS.map((test) => ({
      url: `${SITE_URL}/${test.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
