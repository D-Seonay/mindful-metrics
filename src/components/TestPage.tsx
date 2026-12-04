import { TestInfo, TestIntro } from "@/components/TestIntro";
import { SITE_URL } from "@/lib/site";
import { TEST_CONTENT } from "@/lib/testContent";
import { getTest, type TestSlug } from "@/lib/tests";

/** Shell shared by the eight test pages: heading, the game itself, then the explanations. */
export function TestPage({ slug, children }: { slug: TestSlug; children: React.ReactNode }) {
  const test = getTest(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: test?.name.en,
    description: TEST_CONTENT[slug].seoDescription,
    url: `${SITE_URL}/${slug}`,
    applicationCategory: "GameApplication",
    operatingSystem: "Any",
    inLanguage: ["en", "fr"],
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <TestIntro slug={slug} />
      {children}
      <TestInfo slug={slug} />
    </>
  );
}
