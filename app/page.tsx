"use client";

import ReactMarkdown from "react-markdown";
import URLForm from "./components/urlForm";
import { useState } from "react";

function Home() {
  const [summary, setSummary] = useState("");

  return (
    <div className="p-6">
      <h1>YouTube to Notion converter</h1>
      <URLForm onSummary={setSummary} />
      <ReactMarkdown>{summary}</ReactMarkdown>
    </div>
  );
}

export default Home;
