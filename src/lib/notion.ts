import { NotionAPI } from "notion-client";

export const NOTION_PAGE_ID = "6ae7ab9d-c371-4837-8005-9d6c59ea628c";

const notion = new NotionAPI();

export function getNotionPage() {
  return notion.getPage(NOTION_PAGE_ID);
}
