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
      {/* Hero section */}
      <div className="px-4 sm:px-6 py-16 md:py-24 max-w-3xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="badge badge-neutral mb-6">
            100% free, no sign-up required
          </span>

          <h1 className="text-5xl sm:text-6xl font-medium tracking-tight text-text leading-tight">
            YouTube to Notion
          </h1>

          <p className="mt-6 max-w-lg text-base text-muted leading-relaxed">
            Paste a link, get a clean Markdown summary, and save it straight to
            your Notion workspace.
          </p>

          {/* Feature badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            <span className="badge-neutral">Markdown output</span>
            <span className="badge-neutral">Any language</span>
            <span className="badge-accent">Saves to Notion</span>
          </div>
        </div>

        {/* Input section */}
        <div className="mb-16">
          <div className="max-w-md mx-auto">
            <URLForm onSummary={setSummary} />
          </div>
        </div>

        {/* Summary section */}
        {summary && (
          <div className="mt-16 md:mt-20 animate-in fade-in duration-300">
            <div className="mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <h2 className="text-lg font-medium text-text">Summary</h2>
                  <p className="text-sm text-muted mt-1">
                    Clean, copyable Markdown ready to save
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CopyButton summary={summary} />
                  <SaveToNotionButton summary={summary} />
                </div>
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
