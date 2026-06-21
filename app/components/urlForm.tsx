"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { useState } from "react";
import { toast } from "sonner";

type Props = {
  onSummary: (summary: string) => void;
};

function URLForm({ onSummary }: Props) {
  const [url, setUrl] = useState("");
  const [token, setToken] = useState("");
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
      let summary: string;

      try {
        const response = await fetch("/api/youtube-to-markdown", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ url, token }),
        });

        if (response.status == 429) {
          toast.error("You have reached your daily limit, try again tomorrow.");
          //TODO: Prompt user to buy premium tier if he hasn't yet
          return;
        }

        if (!response.ok) throw new Error();

        summary = (await response.json()).summary;
        onSummary(summary);

        toast.success("Successfully generated summary.");
      } catch (error) {
        toast.error(
          "Something went wrong while trying to generate summary, try again later.",
        );

        return;
      }

      try {
        const videoId = extractVideoUrl(url);

        localStorage.setItem(`summary:${videoId}`, summary);

        const saveResponse = await fetch("/api/summary", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ videoId, summary }),
        });

        const { success } = await saveResponse.json();
        window.history.pushState({}, "", `summary?v=${videoId}`);

        if (success) {
          toast.success("Successfully saved summary.");
        } else {
          toast.error("Something went wrong while trying to save summary.");
        }
      } catch (error) {
        toast.error(
          "Something went wrong while trying to generate summary, try again later.",
        );
      }
    } finally {
      setLoading(false);
    }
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

          {!token && (
            <Turnstile
              siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
              onSuccess={(token) => setToken(token)}
            />
          )}
        </div>

        <button type="submit" className="btn btn-primary">
          {loading ? "Loading..." : "Summarize"}
        </button>
      </form>
    </div>
  );
}

export default URLForm;
