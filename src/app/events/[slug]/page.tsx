import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { events } from "@/data/events";
import { getEvent, getNow } from "@/lib/content";
import { dayToDate, eventState, formatDate, formatEventTime, formatWeekday } from "@/lib/dates";
import { CalendarLinks } from "@/components/events/calendar-links";
import { registrationLabel } from "@/components/events/event-card";
import { BookmarkButton } from "@/components/resources/bookmark-button";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { Photo } from "@/components/shared/photo";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";
import { Button } from "@/components/ui/button";

export const generateStaticParams = () => events.map((e) => ({ slug: e.slug }));
export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const e = await getEvent((await params).slug);
  return e ? { title: e.title, description: e.summary } : { title: "Event not found" };
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const e = await getEvent((await params).slug);
  if (!e) notFound();
  const state = eventState(e, new Date(await getNow()));
  const past = state === "past";
  const changed = state === "postponed" ? "Postponed" : state === "cancelled" ? "Cancelled" : null;
  const internal = e.externalHref?.startsWith("/");
  const facts = [
    ["Date", e.startDate ? `${formatWeekday(dayToDate(e.startDate))}, ${formatDate(dayToDate(e.startDate))}`  + (e.endDate ? ` to ${formatDate(dayToDate(e.endDate))}` : "") : "To be announced"],
    ["Time", formatEventTime(e)],
    ["Venue", e.venue ?? (past ? "Not recorded" : "To be announced")],
    ["Registration", past ? "This event has finished" : registrationLabel(e)],
  ];
  return (
    <article className="bg-ivory">
      <div className="shell pb-24 pt-8 md:pb-32">
        <Link href="/events" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald"><ArrowLeft aria-hidden className="size-4" />The calendar</Link>
        <header className="mt-6"><p className="font-semibold text-laterite">{e.category}{past && <span className="font-normal text-muted">, finished</span>}{changed && <span className="ml-2 rounded-full bg-laterite px-3 py-0.5 text-white">{changed}</span>}</p><h1 className="display mt-2 max-w-[18ch] text-title">{e.title}</h1></header>
        <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
          <div>
            {e.image && <Photo photo={e.image} sizes="(min-width:1024px) 58vw, 100vw" className="mb-9" preload />}
            <div className="max-w-[64ch] space-y-5 text-lg leading-relaxed">{e.body.map((p) => <p key={p}>{p}</p>)}</div>
            {e.externalHref && (
              <Button asChild className="mt-8">{internal ? <Link href={e.externalHref}>{e.externalLabel}</Link> : <a href={e.externalHref} target="_blank" rel="noopener">{e.externalLabel}</a>}</Button>
            )}
          </div>
          <aside className="lg:border-l lg:border-line lg:pl-12">
            <dl className="divide-y divide-line border-y border-line">{facts.map(([k, v]) => <div key={k} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-4"><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}</dl>
            {!past && state !== "cancelled" && <div className="mt-6 flex flex-wrap gap-2.5"><BookmarkButton variant="outline" size="sm" item={{ id: `event-${e.slug}`, kind: "event", title: e.title, excerpt: e.summary, href: `/events/${e.slug}` }} /><CalendarLinks event={e} /><WhatsAppShare variant="outline" size="sm" text={`${e.title}: ${e.summary}`} path={`/events/${e.slug}`} /></div>}
            {e.verification.status !== "confirmed" && <ConfirmNote className="mt-7">{e.verification.note ?? "Date, time and venue."} {e.verification.source.startsWith("http") ? <a href={e.verification.source} target="_blank" rel="noopener" className="underline underline-offset-2">See the source</a> : <>Source: {e.verification.source}</>}</ConfirmNote>}
          </aside>
        </div>
      </div>
    </article>
  );
}
