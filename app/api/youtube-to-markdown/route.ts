import { NextResponse } from "next/server";
import { getTranscript } from "@/app/lib/transcript";
import { summarizeToMd } from "@/app/lib/groq";
import { clerkClient, auth } from "@clerk/nextjs/server";
import { proRatelimit, freeRatelimit } from "@/app/lib/ratelimit";

export async function POST(request: Request) {
  const { userId } = await auth();
  const identifier =
    userId ?? request.headers.get("x-forwarded-for") ?? "anonymous";

  let isPro = false;

  if (userId) {
    const client = await clerkClient();
    const user = await client.users.getUser(userId!);

    isPro = !!user.privateMetadata.isPro;
  }

  const { success } = await (isPro ? proRatelimit : freeRatelimit).limit(
    identifier,
  );

  if (!success) {
    return Response.json({ error: "Daily limit reached" }, { status: 429 });
  }

  const body = await request.json();

  try {
    const transcript = await getTranscript(body.url);
    const summary = await summarizeToMd(transcript);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to convert video" },
      { status: 500 },
    );
  }
}
