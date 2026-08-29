import { NextRequest, NextResponse } from "next/server";
import { clerkClient, auth } from "@clerk/nextjs/server";

export async function GET(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

  const returnUrl = request.cookies.get("notion_return_url")?.value ?? "/";

  try {
    const response = await fetch("https://api.notion.com/v1/oauth/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${btoa(`${process.env.NOTION_CLIENT_ID}:${process.env.NOTION_CLIENT_SECRET}`)}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        code,
        grant_type: "authorization_code",
        redirect_uri: process.env.NOTION_REDIRECT_URI,
      }),
    });

    const data = await response.json();

    const client = await clerkClient();
    await client.users.updateUserMetadata(userId, {
      privateMetadata: { notionAccessToken: data.access_token },
    });

    const redirectResponse = NextResponse.redirect(
      new URL(returnUrl, request.url),
    );
    redirectResponse.cookies.delete("notion_return_url");

    return redirectResponse;
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "something went wrong" },
      { status: 500 },
    );
  }
}
