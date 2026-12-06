import Groq from "groq-sdk";

const PROMPT = `Summarize the following YouTube transcript into a well-structured article in the same language as the transcript.

Use the following markdown structure:
- A clear title (# Title)
- A short introduction paragraph
- Multiple sections with headers (## Section)
- Bullet points where applicable
- A short conclusion

Keep the summary concise but comprehensive. Focus on the key points and insights.

Transcript:`;

let groq: Groq | null = null;

export async function summarizeToMd(transcript: string) {
  if (!groq) groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

  const chatCompletion = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: PROMPT + `\n${transcript}`,
      },
    ],
    model: "openai/gpt-oss-20b",
  });

  console.log(transcript);
  console.log(chatCompletion.choices[0]);

  return chatCompletion.choices[0]?.message?.content || "";
}
