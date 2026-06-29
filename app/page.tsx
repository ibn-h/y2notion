import type { Metadata } from "next";
import { Suspense } from "react";

import SummaryPage from "@/components/pages/summary";
import { createPageMetadata } from "@/lib/seo";

const homeMetadata = createPageMetadata({
  title: "YouTube to Notion — AI Video Summaries in Markdown",
  description:
    "Paste a YouTube link, get a clean Markdown summary, and save it straight to your Notion workspace. Free to use, works in any language.",
  path: "/",
  absoluteTitle: true,
});

type HomePageProps = {
  searchParams: Promise<{ v?: string }>;
};

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const { v } = await searchParams;

  if (v) {
    return {
      ...homeMetadata,
      robots: {
        index: false,
        follow: true,
        googleBot: { index: false, follow: true },
      },
      alternates: { canonical: "/" },
    };
  }

  return homeMetadata;
}

export default function Home() {
  return (
    <Suspense>
      <SummaryPage />
    </Suspense>
  );
}
