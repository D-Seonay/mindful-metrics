/**
 * Canonical origin of the deployed site, used for metadata, the sitemap and share images.
 * Set NEXT_PUBLIC_SITE_URL when the site is served from another domain.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mindful-metrics.vercel.app").replace(/\/$/, "");

export const SITE_HOST = new URL(SITE_URL).host;
