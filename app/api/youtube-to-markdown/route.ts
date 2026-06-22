import { NextResponse } from "next/server";
import { getTranscript } from "@/app/lib/transcript";
import { summarizeToMd } from "@/app/lib/groq";
import { clerkClient, auth } from "@clerk/nextjs/server";
import { proRatelimit, freeRatelimit } from "@/app/lib/ratelimit";
import { verifyTurnstile } from "@/app/lib/turnstile";
import { isValidYouTubeUrl } from "@/app/lib/youtube";

export async function POST(request: Request) {
  const { url, token } = await request.json();

  if (!url || !isValidYouTubeUrl(url)) {
    return Response.json({ error: "invalid YouTube url" }, { status: 400 });
  }

  if (!token || (token as string).length === 0) {
    return Response.json({ error: "invalid YouTube url" }, { status: 400 });
  }

  const isVerified = await verifyTurnstile(token);

  if (!isVerified) {
    console.error(isVerified);
    return NextResponse.json({ error: "verification failed" });
  }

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

  try {
    const transcript = await getTranscript(url);
    const summary = await summarizeToMd(transcript);

    return NextResponse.json({ summary });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "failed to convert video" },
      { status: 500 },
    );
  }
}
