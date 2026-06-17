"use client";

import ReactMarkdown from "react-markdown";
import URLForm from "./components/urlForm";
import SaveToNotionButton from "./components/saveToNotionButton";
import { useState } from "react";

function Home() {
  const [summary, setSummary] = useState("");

  return (
    <div className="p-6 flex flex-col items-center justify-center gap-4 max-w-2xl mx-auto">
      <h1>YouTube to Notion converter</h1>
      <URLForm onSummary={setSummary} />
      <div className="w-full flex items-center justify-start gap-4">
        <SaveToNotionButton summary={summary} />
      </div>
      <div>
        <ReactMarkdown>{summary}</ReactMarkdown>
      </div>
    </div>
  );
}

export default Home;
