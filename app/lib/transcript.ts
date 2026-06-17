import { fetchTranscript } from "youtube-transcript-plus";

export async function getTranscript(url: string) {
  const transcript = await fetchTranscript(url);

  return transcript;
}
