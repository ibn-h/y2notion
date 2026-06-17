import { createNotionPage } from "@/app/lib/notion";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const notionToken = cookieStore.get("notion_token");

  const { content } = await request.json();

  if (!notionToken) {
    NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    await createNotionPage(notionToken!.value, content);
    return NextResponse.json({ msg: "ok" });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Coudln't create Notion page, something went wrong.",
      },
      { status: 500 },
    );
  }
}
