import { NextResponse } from "next/server";
import { clerkClient, auth } from "@clerk/nextjs/server";

export async function GET(request: Request) {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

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

    const { access_token } = await response.json();

    const client = await clerkClient();
    await client.users.updateUserMetadata(userId, {
      privateMetadata: { notionAccessToken: access_token },
    });

    return NextResponse.redirect(new URL("/", request.url));
  } catch (error) {
    return NextResponse.json(
      { error: "something went wrong" },
      { status: 500 },
    );
  }
}
