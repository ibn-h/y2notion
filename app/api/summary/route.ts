import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/app/lib/supabase";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const videoId = searchParams.get("v");

  try {
    const { data } = await supabase
      .from("summaries")
      .select("content")
      .eq("video_id", videoId)
      .single();

    return NextResponse.json({ summary: data?.content ?? null });
  } catch (error) {
    return NextResponse.json(
      {
        error: "something went wrong while trying to get summary",
      },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { videoId, summary } = await request.json();

  if (!videoId || typeof videoId !== "string") {
    return Response.json({ error: "videoId is required" }, { status: 400 });
  }

  if (!summary || typeof summary !== "string") {
    return Response.json({ error: "summary is required" }, { status: 400 });
  }

  try {
    await supabase
      .from("summaries")
      .upsert({ video_id: videoId, content: summary });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: "something went wrong while trying to save summary",
      },
      { status: 500 },
    );
  }
}
