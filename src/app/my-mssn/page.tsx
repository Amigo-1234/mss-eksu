import type { Metadata } from "next";
import { MyMssn } from "@/components/my-mssn/my-mssn";
import { getEvents, getNow } from "@/lib/content";

export const metadata: Metadata = { title: "My MSSN", description: "Your own page: the next prayer, this week's programmes and what you have saved. Kept on your device." };

export default async function MyMssnPage() {
  const now = await getNow();
  return <MyMssn events={await getEvents(now)} renderedAt={now} />;
}
