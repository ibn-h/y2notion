import type { Metadata } from "next";
import ReactMarkdown from "react-markdown";
import fs from "fs";
import path from "path";

import JsonLd from "../components/seo/json-ld";
import {
  breadcrumbSchema,
  createPageMetadata,
  webPageSchema,
} from "../lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Learn how Y2Notion collects, uses, and protects your information when you summarize YouTube videos and save them to Notion.",
  path: "/privacy",
});

const breadcrumbs = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Privacy Policy", path: "/privacy" },
]);

const pageSchema = webPageSchema({
  name: "Privacy Policy",
  description:
    "Learn how Y2Notion collects, uses, and protects your information when you summarize YouTube videos and save them to Notion.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const content = fs.readFileSync(
    path.join(process.cwd(), "content/privacy.md"),
    "utf-8",
  );

  return (
    <>
      <JsonLd data={[breadcrumbs, pageSchema]} />
      <article className="prose prose-neutral max-w-2xl mx-auto py-16 px-6">
        <ReactMarkdown>{content}</ReactMarkdown>
      </article>
    </>
  );
}
