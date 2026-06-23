/** Canonical production URL — override with NEXT_PUBLIC_SITE_URL in deployment. */
export const SITE_NAME = "Y2Notion";

export const SITE_TAGLINE = "YouTube to Notion";

export const SITE_DESCRIPTION =
  "Paste a YouTube link, get a clean Markdown summary, and save it straight to your Notion workspace. Free to use, works in any language.";

export const SITE_KEYWORDS = [
  "YouTube to Notion",
  "YouTube summary",
  "video transcript summary",
  "Markdown summary",
  "Notion integration",
  "YouTube notes",
  "AI video summary",
  "save YouTube to Notion",
];

export const SITE_AUTHOR = {
  name: "Y2Notion",
  url: "https://github.com/ibn-h",
};

export const SITE_CREATOR = "Y2Notion";
export const SITE_PUBLISHER = "Y2Notion";
export const SITE_LOCALE = "en_US";
export const SITE_LANGUAGE = "en";

export const SITE_EMAIL = "y2notion-support@gmail.com";

export const SITE_SOCIAL = {
  github: "https://github.com/ibn-h",
  twitter: "https://x.com/IbnH360123",
};

/** Default OG image — replace with a dedicated 1200×630 asset at this path when ready. */
export const DEFAULT_OG_IMAGE = "/og-image.png";

export const INDEXABLE_ROUTES = [
  { path: "/", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.3 },
  { path: "/terms", changeFrequency: "monthly" as const, priority: 0.3 },
];

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://y2notion.com";
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}
