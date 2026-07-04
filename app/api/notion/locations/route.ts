import { getNotionLocations } from "@/lib/notion";
import { NextResponse } from "next/server";
import { auth, clerkClient } from "@clerk/nextjs/server";

export async function GET() {
  const { userId } = await auth();
  if (!userId) return Response.json({ error: "Unauthorized" }, { status: 401 });

  const client = await clerkClient();
  const user = await client.users.getUser(userId);
  const accessToken = user.privateMetadata.notionAccessToken as string;

  if (!accessToken) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const { pages, dataSources } = await getNotionLocations(accessToken);

    console.log(pages, dataSources);

    return NextResponse.json({ pages, dataSources });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Couldn't get Notion locations, something went wrong",
      },
      { status: 500 },
    );
  }
}
