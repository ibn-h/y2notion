import { NextResponse } from "next/server";
import { getTranscript } from "@/app/lib/transcript";
import { summarizeToMd } from "@/app/lib/groq";

export async function POST(request: Request) {
  console.log("Received POST request");
  const body = await request.json();

  console.log(body);

  try {
    const transcript = await getTranscript(body.url);
    const summary = await summarizeToMd(transcript);

    return NextResponse.json({ msg: "ok", summary });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to convert video" },
      { status: 500 },
    );
  }
}
