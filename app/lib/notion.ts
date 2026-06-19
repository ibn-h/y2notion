/* eslint-disable @typescript-eslint/no-explicit-any */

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
  object: "data_source";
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

  const parent: NotionParent =
    location.type === "page_id"
      ? { type: "page_id", page_id: location.page_id }
      : { type: "data_source_id", data_source_id: location.data_source_id };

  await notion.pages.create({
    parent: parent,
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

  console.log(
    "page object:",
    JSON.stringify(pagesResponse.results[0], null, 2),
  );

  const pages: NotionPage[] = pagesResponse.results.map((page: any) => {
    const titleProperty = Object.values(page.properties).find(
      (prop: any) => prop.type === "title",
    ) as any;

    return {
      id: page.id,
      object: "page",
      title: titleProperty?.title?.[0]?.text.content ?? "Untitled",
    };
  });

  const dataSources: NotionDataSource[] = dataSourcesResponse.results.map(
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
