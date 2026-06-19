import {
  BlockObjectRequest,
  Client,
  CreatePageParameters,
} from "@notionhq/client";
import { markdownToBlocks } from "@tryfabric/martian";

export type NotionPage = {
  id: string;
  object: "page";
  title: string;
};

export type NotionDataSource = {
  id: string;
  object: "database";
  title: string;
};

export type NotionParent =
  | { type: "page_id"; page_id: string }
  | { type: "data_source_id"; data_source_id: string };

export async function createNotionPage(
  accessToken: string,
  content: string,
  location: NotionParent,
) {
  const notion = new Client({ auth: accessToken });
  const blocks = markdownToBlocks(content) as BlockObjectRequest[];
  const contentTitle = content.split("\n")[0];

  await notion.pages.create({
    parent: location as CreatePageParameters["parent"],
    properties: {
      title: { title: [{ text: { content: contentTitle } }] },
    },
    children: blocks,
  });
}

export async function getNotionLocations(accessToken: string) {
  const notion = new Client({ auth: accessToken });

  const [pagesResponse, dataSourcesResponse] = await Promise.all([
    notion.search({ filter: { property: "object", value: "page" } }),
    notion.search({ filter: { property: "object", value: "data_source" } }),
  ]);

  const pages: NotionPage = pagesResponse.results.map((page: any) => ({
    id: page.id,
    object: "page",
    title: page.properties?.title?.title?.[0]?.plain_text ?? "Untitled",
  }));

  const dataSources: NotionPage = dataSourcesResponse.results.map(
    (ds: any) => ({
      id: ds.id,
      object: "data_source",
      title: ds.title?.[0]?.plain_text ?? "Untitled",
    }),
  );

  return {
    pages,
    dataSources,
  };
}
