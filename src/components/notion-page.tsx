"use client";

import type { ExtendedRecordMap } from "notion-types";
import { NotionRenderer } from "react-notion-x";

import "react-notion-x/styles.css";

const mapPageUrl = (pageId: string) =>
  `https://app.notion.com/p/staffun/${pageId.replace(/-/g, "")}`;

export default function NotionPage({
  recordMap,
}: {
  recordMap: ExtendedRecordMap;
}) {
  return (
    <NotionRenderer
      recordMap={recordMap}
      fullPage
      darkMode={false}
      disableHeader
      mapPageUrl={mapPageUrl}
    />
  );
}
