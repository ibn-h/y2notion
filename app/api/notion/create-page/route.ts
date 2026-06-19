import { createNotionPage, NotionParent } from "@/app/lib/notion";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const cookieStore = await cookies();
  const notionToken = cookieStore.get("notion_token");

  const { content, page_id, data_source_id } = await request.json();

  if (!page_id && !data_source_id)
    return NextResponse.json(
      { error: "page_id or data_source_id is required" },
      { status: 400 },
    );

  if (!notionToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const location: NotionParent =
      page_id != null
        ? { type: "page_id", page_id: page_id }
        : { type: "data_source_id", data_source_id: data_source_id };

    await createNotionPage(notionToken!.value, content, location);
    return NextResponse.json({ successful: true });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "couldn't create Notion page, something went wrong",
      },
      { status: 500 },
    );
  }
}
