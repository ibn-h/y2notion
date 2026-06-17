export async function POST(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");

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

  const redirectResponse = Response.redirect("/", 302);
  response.headers.append(
    "Set-Cookie",
    `notion_token=${access_token}; HttpOnly; Path=/`,
  );

  return response;
}
