export {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_AUTHOR,
  SITE_CREATOR,
  SITE_PUBLISHER,
  SITE_LOCALE,
  SITE_LANGUAGE,
  SITE_EMAIL,
  SITE_SOCIAL,
  DEFAULT_OG_IMAGE,
  INDEXABLE_ROUTES,
  getSiteUrl,
  absoluteUrl,
} from "./site";

export { buildGlobalMetadata, createPageMetadata } from "./metadata";

export {
  organizationSchema,
  websiteSchema,
  softwareApplicationSchema,
  breadcrumbSchema,
  webPageSchema,
  homePageSchemas,
} from "./schemas";
