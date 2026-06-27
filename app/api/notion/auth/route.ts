import { request } from "http";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const returnUrl = searchParams.get("returnUrl") ?? "/";

  try {
    const notionUrl = `https://api.notion.com/v1/oauth/authorize?${new URLSearchParams(
      {
        client_id: process.env.NOTION_CLIENT_ID!,
        response_type: "code",
        owner: "user",
        redirect_uri: process.env.NOTION_REDIRECT_URI!,
      },
    )}`;

    const response = NextResponse.redirect(notionUrl);
    response.cookies.set("notion_return_url", returnUrl, {
      httpOnly: true,
      path: "/",
      sameSite: "lax",
    });

    return response;
  } catch (error) {
    NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}
