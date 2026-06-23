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
  title: "Terms of Service",
  description:
    "Read the Y2Notion Terms of Service covering account use, YouTube transcript summarization, Notion integration, and subscriptions.",
  path: "/terms",
});

const breadcrumbs = breadcrumbSchema([
  { name: "Home", path: "/" },
  { name: "Terms of Service", path: "/terms" },
]);

const pageSchema = webPageSchema({
  name: "Terms of Service",
  description:
    "Read the Y2Notion Terms of Service covering account use, YouTube transcript summarization, Notion integration, and subscriptions.",
  path: "/terms",
});

export default function TermsPage() {
  const content = fs.readFileSync(
    path.join(process.cwd(), "content/tos.md"),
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
