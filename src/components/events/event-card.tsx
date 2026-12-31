import Link from "next/link";
import type { EventItem, EventState } from "@/types/content";
import { formatEventTime } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { EventDate } from "./event-date";
import { CalendarLinks } from "./calendar-links";
import { SaveIcon } from "@/components/resources/save-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";

export const registrationLabel = (e: EventItem) =>
  ({ none: "Open to attend", contact: "Contact us to register", organiser: "Register with the organiser", pending: "Registration not open yet", open: "Registration open", closed: "Registration closed" })[e.registration.kind];

/** A ledger row: date in the margin, details beside it. */
export function EventCard({ event, state, actions = true, compact }: { event: EventItem; state: EventState; actions?: boolean; /** On phones, leave the summary and buttons to the event page. */ compact?: boolean }) {
  const past = state === "past" || state === "cancelled";
  return (
    <article className={cn("group grid gap-x-10 gap-y-5 border-t border-line py-8 sm:grid-cols-[6rem_minmax(0,1fr)] lg:py-10", compact && "max-sm:grid-cols-[5rem_minmax(0,1fr)] max-sm:gap-x-4 max-sm:py-5", past && "text-ink/80")}>
      <EventDate event={event} className={past ? "text-muted" : "text-emerald"} />
      <div>
        <p className="text-sm font-semibold text-laterite">{event.category}{state === "past" && <span className="font-normal text-muted">, finished</span>}{(state === "postponed" || state === "cancelled") && <span className="ml-2 rounded-full bg-laterite px-2.5 py-0.5 text-white">{state === "postponed" ? "Postponed" : "Cancelled"}</span>}</p>
        <h3 className="display mt-1 text-heading"><Link href={`/events/${event.slug}`} className="transition-colors hover:text-forest">{event.title}</Link></h3>
        <p className={cn("mt-2.5 max-w-[58ch] text-muted", compact && "max-sm:hidden")}>{event.summary}</p>
        {!past && (
          <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
            <span>{formatEventTime(event)}</span><span>{event.venue ?? "Venue to be announced"}</span><span>{registrationLabel(event)}</span>
          </p>
        )}
        {actions && !past && (
          <div className={cn("mt-5 flex flex-wrap gap-2.5", compact && "max-sm:hidden")}>
            <SaveIcon item={{ id: `event-${event.slug}`, kind: "event", title: event.title, excerpt: event.summary, href: `/events/${event.slug}` }} />
            <CalendarLinks event={event} />
            <WhatsAppShare variant="outline" size="sm" text={`${event.title}: ${event.summary}`} path={`/events/${event.slug}`} />
          </div>
        )}
      </div>
    </article>
  );
}
