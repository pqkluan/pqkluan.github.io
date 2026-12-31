import NotionPage from "@/components/notion-page";
import { getNotionPage } from "@/lib/notion";

export default async function Home() {
  const recordMap = await getNotionPage();

  return <NotionPage recordMap={recordMap} />;
}
