"use client";

import ReactMarkdown from "react-markdown";
import URLForm from "./components/urlForm";
import SaveToNotionButton from "./components/saveToNotionButton";
import CopyButton from "./components/copyButton";
import { useState } from "react";

function Home() {
  const [summary, setSummary] = useState("");

  return (
    <div className="p-6 flex flex-col items-center justify-center max-w-100 mx-auto">
      <h1 className="mb-3">YouTube to Notion</h1>
      <p className="text-center text-sm mb-6">
        Convert YouTube videos to a clean summary in Markdown.
      </p>
      <URLForm onSummary={setSummary} />

      {summary && (
        <>
          <div className="mt-6 w-full flex items-center justify-start gap-2">
            <SaveToNotionButton summary={summary} />
            <CopyButton summary={summary} />
          </div>
          <div className="mt-3 card">
            <ReactMarkdown>{summary}</ReactMarkdown>
          </div>
        </>
      )}
    </div>
  );
}

export default Home;
