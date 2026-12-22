import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Hanken_Grotesk } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Providers } from "@/components/Providers";
import { Layout } from "@/components/Layout";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const body = Hanken_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-body" });
// Condensed signage face, used for scores and headings only.
const display = Big_Shoulders({ subsets: ["latin"], display: "swap", variable: "--font-display", adjustFontFallback: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Mindful Metrics - Cognitive Performance Training",
    template: "%s | Mindful Metrics",
  },
  description: "Eight quick tests for your reaction time, typing speed, aim, memory and color vision. Get a grade, then challenge a friend to beat it.",
  keywords: ["reflex test", "reaction time", "typing test", "aim trainer", "cognitive training"],
  authors: [{ name: "Mindful Metrics" }],
  creator: "Mindful Metrics",
  verification: {
    google: "W21oSCqITEuKtPO3qZtHDww6DZE5TtoHG40ac4A_aJo",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: SITE_URL,
    siteName: "Mindful Metrics",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mindful Metrics",
    description: "Eight quick tests for your reflexes, typing, aim and memory. Get a grade, then challenge a friend.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1b2d",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`} suppressHydrationWarning>
      <body className="antialiased">
        <Providers>
          <Layout>
            {children}
          </Layout>
        </Providers>
        <Analytics />
        <SpeedInsights />
        <Script defer src="https://stats.seonay.eu/insight.js" data-website-id="1d38485b-05b6-42f7-a705-b19669df65bb" data-domains="mindful-metrics.seonay.com" strategy="afterInteractive" />
      </body>
    </html>
  );
}
