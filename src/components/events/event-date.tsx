import type { EventItem } from "@/types/content";
import { dayToDate, formatParts } from "@/lib/dates";
import { cn } from "@/lib/utils";

export function EventDate({ event, className }: { event: Pick<EventItem, "startDate">; className?: string }) {
  if (!event.startDate) {
    return <p className={cn("w-24 shrink-0", className)}><span className="display block text-3xl leading-none">Soon</span><span className="mt-1.5 block text-sm opacity-75">Date to be announced</span></p>;
  }
  const p = formatParts(dayToDate(event.startDate));
  return (
    <p className={cn("w-24 shrink-0", className)}>
      <time dateTime={event.startDate}>
        <span className="display block text-6xl leading-[0.8]">{p.day}</span>
        <span className="mt-2.5 block text-sm font-semibold">{p.month} {p.year}</span>
        <span className="block text-sm opacity-90">{p.weekday}</span>
      </time>
    </p>
  );
}
