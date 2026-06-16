import { NextResponse } from "next/server";
import { getTranscript } from "@/app/lib/transcript";

export async function POST(request: Request) {
  console.log("Received POST request");

  try {
    const { URL } = await request.json();

    const transcript = await getTranscript(URL);

    return NextResponse.json({ msg: "ok" });
  } catch (error) {
    console.error(error);

    NextResponse.json({ error: "Failed to convert video" }, { status: 500 });
  }
}
