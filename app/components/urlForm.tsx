"use client";

import { Turnstile } from "@marsidev/react-turnstile";
import { useState } from "react";
import { toast } from "sonner";
import { extractVideoUrl, isValidYouTubeUrl } from "@/app/lib/youtube";
import { useUser } from "@clerk/nextjs";

type Props = {
  onSummary: (summary: string) => void;
};

function URLForm({ onSummary }: Props) {
  const { isSignedIn, isLoaded } = useUser();

  const [url, setUrl] = useState("");
  const [showVerification, setShowVerification] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isLoaded) return null;

  const handleSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();

    if (!isValidYouTubeUrl(url)) {
      toast.error("Invalid YouTube URL, please try again.");
      return;
    }

    setLoading(true);
    setShowVerification(true);
  };

  const handleVerified = async (token: string) => {
    setLoading(true);
    setShowVerification(false);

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

      if (isSignedIn) {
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

          if (!success) {
            toast.error("Something went wrong while trying to save summary.");
          }
        } catch (error) {
          toast.error(
            "Something went wrong while trying to generate summary, try again later.",
          );
        }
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
        className="w-full flex items-stretch justify-center gap-3"
      >
        <input
          type="text"
          placeholder="YouTube video URL..."
          className="w-sm text-base input"
          required
          autoFocus
          onChange={(e) => setUrl(e.target.value)}
        />

        <button type="submit" className="btn-primary">
          {loading ? "Loading..." : "Summarize"}
        </button>
      </form>

      {showVerification && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-surface rounded-lg p-6">
            <p className="mb-4 text-center">Verifying...</p>
            <Turnstile
              siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
              onSuccess={handleVerified}
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default URLForm;
