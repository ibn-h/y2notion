import { createNotionPage, ParentLocation } from "@/app/lib/notion";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const notionToken = cookieStore.get("notion_token");

  const { content, page_id, data_source_id } = await request.json();

  if (!notionToken) {
    NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const location: ParentLocation =
      page_id != null
        ? { type: "page _id", page_id: page_id }
        : { type: "data_source_id", data_source_id: data_source_id };

    await createNotionPage(notionToken!.value, content, location);
    return NextResponse.json({ msg: "ok" });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Couldn't create Notion page, something went wrong.",
      },
      { status: 500 },
    );
  }
}
