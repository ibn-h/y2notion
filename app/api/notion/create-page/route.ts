import { createNotionPage, NotionParent } from "@/app/lib/notion";
import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const accessToken = user.privateMetadata.notionAccessToken as string;

  if (!accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const { content, page_id, data_source_id } = await request.json();

  if (!page_id && !data_source_id)
    return NextResponse.json(
      { error: "page_id or data_source_id is required" },
      { status: 400 },
    );

  try {
    const location: NotionParent =
      page_id != null
        ? { type: "page_id", page_id: page_id }
        : { type: "data_source_id", data_source_id: data_source_id };

    await createNotionPage(accessToken, content, location);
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
