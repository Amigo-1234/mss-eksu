import Link from "next/link";
import { getEvents } from "@/lib/content";
import { EventCard } from "@/components/events/event-card";
import { WeeklySchedule } from "@/components/events/weekly-schedule";
import { EmptyState } from "@/components/shared/empty-state";
import { Button } from "@/components/ui/button";

export async function EventsSection({ nowISO }: { nowISO: string }) {
  const events = (await getEvents(nowISO)).filter((e) => e.state !== "past").slice(0, 3);
  return (
    <section aria-labelledby="events-title" className="bg-ivory">
      <div className="shell section grid gap-x-20 gap-y-7 md:gap-y-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="events-title" className="display text-title">What&apos;s coming up</h2>
          <p className="mt-3 max-w-[38ch] md:mt-5 md:text-lg text-muted">Save a date to your phone, or send it to a friend and come together.</p>
          <Button asChild className="mt-5 md:mt-7"><Link href="/events">All events</Link></Button>
        </div>
        <div className="border-b border-line">
          {events.length ? events.map((e) => <EventCard key={e.slug} event={e} state={e.state} compact />) : (
            <EmptyState title="Nothing on the calendar yet" body="New programmes will appear here as soon as they are announced." />
          )}
          <WeeklySchedule compact />
        </div>
      </div>
    </section>
  );
}
