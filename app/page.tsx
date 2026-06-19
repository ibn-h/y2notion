"use client";

import URLForm from "./components/urlForm";
import SaveToNotionButton from "./components/saveToNotionButton";
import CopyButton from "./components/copyButton";
import MarkdownPreview from "./components/markdownPreview";

import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

function Home() {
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
  }, []);

  return (
    <div className="p-6 flex flex-col items-center justify-center max-w-100 mx-auto md:max-w-2xl">
      <Toaster />

      <div className="flex items-center justify-center flex-col max-w-100">
        <h1 className="mb-3">YouTube to Notion</h1>
        <p className="text-center text-sm mb-6">
          Convert YouTube videos to a clean summary in Markdown.
        </p>
        <URLForm onSummary={setSummary} />
      </div>

      {summary && (
        <>
          <div className="mt-6 md:mt-10 w-full flex items-center justify-start gap-2">
            <SaveToNotionButton summary={summary} />
            <CopyButton summary={summary} />
          </div>
          <div className="mt-3 card">
            <MarkdownPreview content={summary} />
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
