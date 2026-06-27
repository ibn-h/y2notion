import { createNotionPage, NotionParent } from "@/app/lib/notion";
import { NextRequest, NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { z } from "zod";

export async function POST(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const accessToken = user.privateMetadata.notionAccessToken as string;

  if (!accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const schema = z
    .object({
      content: z.string().min(0),
      page_id: z.string().optional(),
      data_source_id: z.string().optional(),
    })
    .refine((data) => data.page_id || data.data_source_id, {
      error: "page_id or data_source_id is required",
    });

  const body = await request.json();
  console.log(body);

  const result = schema.safeParse(body);

  console.log("Result: ", result);

  if (!result.success) {
    console.error("Errors: ", result.error);

    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }

  const { content, page_id, data_source_id } = result.data;

  if (!page_id && !data_source_id)
    return NextResponse.json(
      { error: "page_id or data_source_id is required" },
      { status: 400 },
    );

  try {
    const location: NotionParent =
      page_id != null
        ? { type: "page_id", page_id: page_id }
        : { type: "data_source_id", data_source_id: data_source_id! };

    await createNotionPage(accessToken, content, location);
    return NextResponse.json({ success: true });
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
