"use client";

import { useState } from "react";
import { toast } from "sonner";

type Props = {
  onSummary: (summary: string) => void;
};

function URLForm({ onSummary }: Props) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const extractVideoUrl = (url: string): string | null => {
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
    );
    return match ? match[1] : null;
  };

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch("/api/youtube-to-markdown", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ url }),
      });

      if (!response.ok) throw new Error();
      const { summary } = await response.json();
      onSummary(summary);

      const videoId = extractVideoUrl(url);

      localStorage.setItem(`summary:${videoId}`, summary);

      const saveResponse = await fetch("/api/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ videoId, summary }),
      });

      const { success } = await saveResponse.json();

      window.history.pushState({}, "", `summary?v=${videoId}`);

      toast.success("Successfully generated summary.");
    } catch (error) {
      toast.error(
        "Something went wrong while trying to generate summary, try again later.",
      );
    }

    setLoading(false);
  };

  return (
    <div className="w-full">
      <form
        action="submit"
        onSubmit={handleSubmit}
        className="w-full flex items-center justify-center gap-2"
      >
        <div className="w-full">
          <input
            type="text"
            placeholder="YouTube video URL..."
            className="w-full text-xs input"
            required
            autoFocus
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          {loading ? "Loading..." : "Summarize"}
        </button>
      </form>
    </div>
  );
}

export default URLForm;
