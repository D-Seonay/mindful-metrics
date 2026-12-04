import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChallengeLanding } from "@/components/ChallengeLanding";
import { getGrade, getTest, parseScore } from "@/lib/tests";

interface Props {
  params: Promise<{ test: string; score: string }>;
}

async function resolve(params: Props["params"]) {
  const { test: slug, score: raw } = await params;
  const test = getTest(slug);
  if (!test) return null;
  const score = parseScore(test, raw);
  if (score === null) return null;
  return { test, score };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const result = await resolve(params);
  if (!result) return {};
  const { test, score } = result;
  const value = test.format(score);
  const title = `${value} on ${test.name.en} — can you beat it?`;
  const description = `Someone scored ${value} (grade ${getGrade(test, score)}) on the ${test.name.en} test. Take the same test and beat them.`;
  return {
    title,
    description,
    // Score pages are endless user-generated URLs: keep them out of the index.
    robots: { index: false, follow: true },
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page({ params }: Props) {
  const result = await resolve(params);
  if (!result) notFound();
  return <ChallengeLanding slug={result.test.slug} score={result.score} />;
}
