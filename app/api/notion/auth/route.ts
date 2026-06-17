export async function GET(request: Request) {
  const params = new URLSearchParams({
    client_id: process.env.NOTION_CLIENT_ID!,
    response_type: "code",
    owner: "user",
    redirect_uri: process.env.NOTION_REDIRECT_URI!,
  });

  return Response.redirect(
    `https://api.notion.com/v1/oauth/authorize?${params}`,
  );
}
