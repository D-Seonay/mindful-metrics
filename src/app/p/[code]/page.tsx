import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileLanding } from "@/components/ProfileLanding";
import { decodeProfile, getGlobalScore } from "@/lib/profile";

interface Props {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { code } = await params;
  const points = decodeProfile(code);
  if (!points) return {};
  const score = getGlobalScore(points);
  const title = `Brain score ${score}/100 — what's yours?`;
  const description = "Reflexes, typing, aim, memory and color vision in one profile. Take the tests and compare.";
  return {
    title,
    description,
    // Profile pages are endless user-generated URLs: keep them out of the index.
    robots: { index: false, follow: true },
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page({ params }: Props) {
  const { code } = await params;
  const points = decodeProfile(code);
  if (!points) notFound();
  return <ProfileLanding points={points} />;
}
