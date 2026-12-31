import { CalendarPlus, Download } from "lucide-react";
import type { EventItem, WeeklyProgramme } from "@/types/content";
import { googleCalendarUrl, icsDataUrl, weeklyCalendar } from "@/lib/calendar";
import { Button } from "@/components/ui/button";

function Pair({ google, ics, file }: { google: string; ics: string; file: string }) {
  return (
    <>
      <Button asChild variant="outline" size="sm"><a href={google} target="_blank" rel="noopener"><CalendarPlus aria-hidden />Google Calendar</a></Button>
      <Button asChild variant="outline" size="sm"><a href={ics} download={`${file}.ics`}><Download aria-hidden />Calendar file</a></Button>
    </>
  );
}
/** Rendered only for events with a published date. */
export function CalendarLinks({ event }: { event: EventItem }) {
  const google = googleCalendarUrl(event);
  const ics = icsDataUrl(event);
  return google && ics ? <Pair google={google} ics={ics} file={event.slug} /> : null;
}
/** Adds a class that repeats every week. */
export function WeeklyCalendarLinks({ weekly, today }: { weekly: WeeklyProgramme; today: string }) {
  return <Pair {...weeklyCalendar(weekly, today)} file={weekly.id} />;
}
