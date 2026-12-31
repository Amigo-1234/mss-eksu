import type { Metadata } from "next";
import { BookmarkList } from "@/components/resources/bookmark-list";
export const metadata: Metadata = { title: "Saved", description: "Everything you have saved on this device." };
export default function BookmarksPage() {
  return (
    <section className="bg-ivory"><div className="mx-auto max-w-[52rem] px-5 pb-28 pt-12 md:pt-20">
      <h1 className="display text-title text-emerald">Saved</h1><p className="mb-10 mt-4 text-lg text-muted">Kept on this device only. Clearing your browser data removes them.</p><BookmarkList />
    </div></section>
  );
}
