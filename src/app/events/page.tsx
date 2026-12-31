import type { Metadata } from "next";
import { Suspense } from "react";
import { getEvents, getNow } from "@/lib/content";
import { eventCategories } from "@/data/events";
import { ProgrammeCalendar } from "@/components/events/programme-calendar";
import { ConfirmNote } from "@/components/shared/confirm-note";

export const metadata: Metadata = { title: "Calendar", description: "MSSN EKSU programmes by month, week and day, with Gregorian and Hijri dates." };

export default async function EventsPage() {
  const now = await getNow();
  return (
    <section className="bg-white">
      <div className="shell pb-24 pt-10 md:pb-32 md:pt-16">
        <h1 className="display text-title">What&apos;s on</h1>
        <p className="mb-8 mt-4 max-w-[52ch] text-lg text-muted">Choose a day, save what you want to attend, or add it to your phone&apos;s calendar.</p>
        <Suspense fallback={<p role="status" className="min-h-[40rem] text-muted">Loading the calendar</p>}><ProgrammeCalendar events={await getEvents(now)} categories={eventCategories} renderedAt={now} /></Suspense>
        <ConfirmNote className="mt-6">Dates and weekly times come from flyers of November and December 2026. Please confirm when weekly classes resume in 2027.</ConfirmNote>
      </div>
    </section>
  );
}
