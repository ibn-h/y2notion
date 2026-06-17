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
    <div>
      <form action="submit" className="card p-6">
        <div className="mb-3">
          <input
            type="text"
            placeholder="YouTube video URL..."
            className="form-control text-xs"
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          onClick={(e) => handleSubmit(e)}
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default URLForm;
