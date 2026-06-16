import { YoutubeTranscript } from "@danielxceron/youtube-transcript";

export async function getTranscript(URL: string) {
  const transcript = await YoutubeTranscript.fetchTranscript(URL);
  console.log("Received transcript: ", transcript);
}
