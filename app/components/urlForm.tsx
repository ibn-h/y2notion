"use client";

import { useState } from "react";

type Props = {
  onSummary: (summary: string) => void;
};

function URLForm({ onSummary }: Props) {
  const [url, setUrl] = useState("https://www.youtube.com/watch?v=DHjqpvDnNGE");

  const handleSubmit = async (e: React.MouseEvent) => {
    e.preventDefault();

    const response = await fetch(
      "http://localhost:3000/api/youtube-to-markdown",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      },
    );

    const { summary } = await response.json();
    onSummary(summary);
  };

  return (
    <div className="w-full">
      <form
        action="submit"
        className="w-full flex items-center justify-center gap-2"
      >
        <div className="w-full">
          <input
            type="text"
            placeholder="YouTube video URL..."
            className="w-full text-xs input"
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          onClick={(e) => handleSubmit(e)}
        >
          Summarize
        </button>
      </form>
    </div>
  );
}

export default URLForm;
