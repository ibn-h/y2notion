import { auth } from "@clerk/nextjs/server";
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";
import z from "zod";

const postBodySchema = z.object({
  videoId: z.string().min(1),
  summary: z.string().min(1),
});

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const videoId = searchParams.get("v");

  if (!supabase) return NextResponse.json({ summary: null });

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

  const parsed = postBodySchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: "invalid request" }, { status: 400 });
  }

  const { videoId, summary } = parsed.data;

  if (!supabase) return NextResponse.json({ success: true });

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
