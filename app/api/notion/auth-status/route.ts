import { NextResponse } from "next/server";
import { clerkClient, auth } from "@clerk/nextjs/server";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return Response.json({ notionIsConnected: false });

  const client = await clerkClient();
  const user = await client.users.getUser(userId);

  return NextResponse.json({
    notionIsConnected: !!user.privateMetadata.notionAccessToken,
  });
}
