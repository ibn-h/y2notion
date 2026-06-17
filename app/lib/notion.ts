import { BlockObjectRequest, Client } from "@notionhq/client";
import { markdownToBlocks } from "@tryfabric/martian";

export async function createNotionPage(accesToken: string, content: string) {
  const notion = new Client({ auth: accesToken });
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
