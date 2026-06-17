import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const cookieStore = await cookies();
  const notionToken = cookieStore.get("notion_token");

  console.log(!!notionToken);

  return NextResponse.json({ isAuthenticated: !!notionToken });
}
