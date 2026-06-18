import { BlockObjectRequest, Client } from "@notionhq/client";
import { markdownToBlocks } from "@tryfabric/martian";

export async function createNotionPage(accessToken: string, content: string) {
  const notion = new Client({ auth: accessToken });
  const blocks = markdownToBlocks(content) as BlockObjectRequest[];
  const contentTitle = content.split("\n")[0];

  await notion.pages.create({
    parent: { workspace: true },
    properties: {
      title: { title: [{ text: { content: contentTitle } }] },
    },
    children: blocks,
  });
}

export async function getNotionLocations(accessToken: string) {
  const notion = new Client({ auth: accessToken });

  const [pagesResponse, databasesResponse] = await Promise.all([
    notion.search({ filter: { property: "object", value: "page" } }),
    notion.search({ filter: { property: "object", value: "data_source" } }),
  ]);

  return {
    pages: pagesResponse.results,
    databases: databasesResponse.results,
  };
}
