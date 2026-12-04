import type { Metadata } from "next";
import { TEST_CONTENT } from "@/lib/testContent";
import type { TestSlug } from "@/lib/tests";

/** Search and social metadata of a test page. */
export function testMetadata(slug: TestSlug): Metadata {
  const { seoTitle, seoDescription } = TEST_CONTENT[slug];
  return {
    title: seoTitle,
    description: seoDescription,
    alternates: { canonical: `/${slug}` },
    openGraph: { title: seoTitle, description: seoDescription, url: `/${slug}`, type: "website" },
    twitter: { card: "summary_large_image", title: seoTitle, description: seoDescription },
  };
}
