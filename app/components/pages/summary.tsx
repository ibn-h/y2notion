"use client";

import URLForm from "../urlForm";
import SaveToNotionButton from "../saveToNotionButton";
import CopyButton from "../copyButton";
import MarkdownPreview from "../markdownPreview";
import HowItWorks from "../howItWorks";
import Benefits from "../benefits";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

function SummaryPage() {
  const searchParams = useSearchParams();
  const [summary, setSummary] = useState("");

  useEffect(() => {
    const videoId = searchParams.get("v");
    if (!videoId) return;

    const loadSummary = async () => {
      const cached = localStorage.getItem(`summary:${videoId}`);
      if (cached) {
        setSummary(cached);
        return;
      }

      const response = await fetch(`/api/summary?v=${videoId}`);
      const { summary } = await response.json();

      if (summary) {
        setSummary(summary);
        localStorage.setItem(`summary:${videoId}`, summary);
      }
    };

    loadSummary();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-app">
      <div className="px-6 py-16 md:py-24 max-w-2xl mx-auto">
        <div className="flex flex-col items-center text-center">
          <span className="badge badge-neutral mb-5">
            100% free, no sign-up required
          </span>

          <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-[#2F2F2F]">
            YouTube to Notion
          </h1>

          <p className="mt-4 max-w-md text-[15px] text-muted leading-relaxed">
            Paste a link, get a clean Markdown summary, and save it straight to
            your Notion workspace.
          </p>

          <div className="mt-8 w-full max-w-md">
            <URLForm onSummary={setSummary} />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            <span className="badge-neutral">Markdown output</span>
            <span className="badge-neutral">Any language</span>
            <span className="badge-accent">Saves to Notion</span>
          </div>
        </div>

        {/* Result */}
        {summary && (
            <div className="mt-16 md:mt-20">
            <div className="flex items-center justify-between mb-3">
              <p className="text-label">Summary</p>
              <div className="flex items-stretch gap-2">
                <CopyButton summary={summary} />
                <SaveToNotionButton summary={summary} />
              </div>
            </div>

            <div className="card">
              <MarkdownPreview content={summary} />
            </div>
          </div>
        )}
      </div>

      <HowItWorks />
      <Benefits />
    </div>
  );
}

export default SummaryPage;
