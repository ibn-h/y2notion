import { NextResponse } from "next/server";

export async function GET() {
  try {
    const params = new URLSearchParams({
      client_id: process.env.NOTION_CLIENT_ID!,
      response_type: "code",
      owner: "user",
      redirect_uri: process.env.NOTION_REDIRECT_URI!,
    });

    return NextResponse.redirect(
      `https://api.notion.com/v1/oauth/authorize?${params}`,
    );
  } catch (error) {
    NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
