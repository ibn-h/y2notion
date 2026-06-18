import { getNotionLocations } from "@/app/lib/notion";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const notionToken = cookieStore.get("notion_token");

  if (!notionToken) {
    NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const { pages, data_sources } = await getNotionLocations(notionToken!.value);
    return NextResponse.json({ pages, data_sources });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Couldn't get Notion locations, something went wrong.",
      },
      { status: 500 },
    );
  }
}
