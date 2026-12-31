import type { Metadata } from "next";
import { Suspense } from "react";
import { ReminderList } from "@/components/learning/reminder-list";
import { reminders } from "@/lib/content";

export const metadata: Metadata = { title: "Verses and hadith", description: "Short verses and hadith in Arabic and English, each with its source." };
export default function RemindersPage() {
  return (
    <section className="bg-white"><div className="shell pb-24 pt-12 md:pb-32 md:pt-20">
      <h1 className="display text-title">Verses and hadith</h1><p className="mb-8 mt-4 max-w-[54ch] text-lg text-muted">The short readings that appear on the front page, all in one place. Each links to its source, where the full context is.</p>
      <Suspense fallback={<p role="status" className="min-h-[40rem] text-muted">Loading</p>}><ReminderList items={reminders} /></Suspense>
    </div></section>
  );
}
