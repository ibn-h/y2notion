import { Supadata } from "@supadata/js";

const supadata = new Supadata({ apiKey: process.env.SUPADATA_API_KEY! });

export async function getTranscript(url: string): Promise<string> {
  const result = await supadata.transcript({ url, text: true, lang: "en" });

  if ("content" in result) {
    return result.content as string;
  }

  throw new Error(`Transcript isn't available yet. Job ID: ${result.jobId}`);
}
