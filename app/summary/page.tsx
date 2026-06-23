import type { Metadata } from "next";
import { Suspense } from "react";

import SummaryPage from "../components/pages/summary";
import { createPageMetadata } from "../lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Summary",
  description:
    "View your YouTube video summary in Markdown and save it to Notion.",
  path: "/summary",
  noIndex: true,
});

export default function SummaryRoutePage() {
  return (
    <Suspense>
      <SummaryPage />
    </Suspense>
  );
}
