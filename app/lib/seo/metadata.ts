import type { Metadata } from "next";

import {
  DEFAULT_OG_IMAGE,
  SITE_AUTHOR,
  SITE_CREATOR,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LOCALE,
  SITE_NAME,
  SITE_PUBLISHER,
  SITE_TAGLINE,
  getSiteUrl,
} from "./site";

type PageMetadataOptions = {
  title: string;
  description?: string;
  path: string;
  noIndex?: boolean;
  /** Skip the `%s | Y2Notion` title template from the root layout. */
  absoluteTitle?: boolean;
};

export function buildGlobalMetadata(): Metadata {
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: `${SITE_TAGLINE} — AI Video Summaries in Markdown`,
      template: `%s | ${SITE_NAME}`,
    },
    description: SITE_DESCRIPTION,
    keywords: SITE_KEYWORDS,
    authors: [SITE_AUTHOR],
    creator: SITE_CREATOR,
    publisher: SITE_PUBLISHER,
    applicationName: SITE_NAME,
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: "/",
      languages: {
        [SITE_LOCALE.replace("_", "-")]: "/",
      },
    },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      url: "/",
      siteName: SITE_NAME,
      title: `${SITE_TAGLINE} — AI Video Summaries in Markdown`,
      description: SITE_DESCRIPTION,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${SITE_TAGLINE}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE_TAGLINE} — AI Video Summaries in Markdown`,
      description: SITE_DESCRIPTION,
      images: [DEFAULT_OG_IMAGE],
      creator: "@IbnH360123",
    },
    category: "technology",
  };
}

export function createPageMetadata({
  title,
  description = SITE_DESCRIPTION,
  path,
  noIndex = false,
  absoluteTitle = false,
}: PageMetadataOptions): Metadata {
  const titleField = absoluteTitle ? { absolute: title } : title;

  return {
    title: titleField,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: `${SITE_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
      creator: "@IbnH360123",
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
        googleBot: {
          index: false,
          follow: false,
        },
      },
    }),
  };
}
