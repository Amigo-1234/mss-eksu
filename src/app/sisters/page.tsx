import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArchMask, ArchOutline } from "@/components/ornament/arch";
import { EventCard } from "@/components/events/event-card";
import { WeeklyCalendarLinks } from "@/components/events/calendar-links";
import { BookmarkButton } from "@/components/resources/bookmark-button";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { PhotoCredit } from "@/components/shared/photo";
import { RequestForm } from "@/components/shared/request-form";
import { galleryPhotos } from "@/data/images";
import { administrations } from "@/data/organisation";
import { sistersRequests } from "@/data/requests";
import { places, weeklyProgrammes } from "@/data/weekly";
import { getEvents, getNow } from "@/lib/content";
import { lagosDay } from "@/lib/dates";
import { lowerFirst } from "@/lib/utils";

export const metadata: Metadata = { title: "Sisters", description: "Sisters' Circle, learning, mentorship and support for Muslim sisters at EKSU." };

const circle = weeklyProgrammes.find((w) => w.id === "sisters-circle")!;
const photo = galleryPhotos.find((p) => p.id === "muscat-colonnade")!;
const offers = [
  { t: "Learn", b: "Read a text together with a teacher, then ask what you could not ask in a mixed class.", href: "/resources", l: "Learning centre" },
  { t: "Find a mentor", b: "Ask to be introduced to a sister further along in your course.", href: "/community", l: "Find your community" },
  { t: "Get support", b: "Food, fees, health or a hard week. You can ask for a sister to answer.", href: "/welfare", l: "Welfare" },
  { t: "Serve", b: "Help to run a gathering, teach a younger sister or join an outreach.", href: "/contact?topic=volunteer", l: "Offer your time" },
];

export default async function SistersPage() {
  const now = await getNow();
  const events = (await getEvents(now)).filter((e) => e.category === "Sisters");
  const leaders = administrations.find((a) => a.current)!.members.filter((m) => m.name && /Ameerah|Khatibah|Sisters/.test(m.role));
  return (
    <>
      <section className="relative isolate overflow-clip bg-emerald text-ivory">
        <div className="shell grid gap-x-16 gap-y-10 pt-12 md:pt-20 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
          <div className="lg:pb-24">
            <h1 className="display rise text-title">Room to ask, room to grow</h1>
            <p className="rise mt-6 max-w-[46ch] text-lg text-ivory/85" style={{ "--d": "90ms" } as React.CSSProperties}>Every Thursday, right after Zuhr, sisters at EKSU meet at the {places.miniMasjid.name}. Come with a question, or only to listen.</p>
            <div className="rise mt-8 flex flex-wrap gap-2.5" style={{ "--d": "160ms" } as React.CSSProperties}>
              <BookmarkButton variant="gold" size="sm" label="Save Sisters' Circle" item={{ id: "weekly-sisters-circle", kind: "programme", title: circle.title, excerpt: `${circle.day}s, ${lowerFirst(circle.time)}, ${circle.place}`, href: "/sisters" }} />
              <WeeklyCalendarLinks weekly={circle} today={lagosDay(new Date(now))} />
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[30rem] text-gold"><div className="open-arch"><ArchMask className="relative aspect-[1/1.05]"><Image src={photo.src} alt={photo.alt} fill preload sizes="(min-width:1024px) 480px, 100vw" className="settle object-cover" /></ArchMask></div><ArchOutline className="-inset-3 size-[calc(100%+1.5rem)]" /></div>
        </div>
        <p className="bg-emerald-dark"><span className="shell block py-3.5 text-[0.8125rem] text-ivory/75">{photo.caption} <PhotoCredit photo={photo} /></span></p>
      </section>

      <section className="bg-ivory">
        <div className="shell section">
          <div className="grid gap-x-16 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {offers.map((o) => <div key={o.t} className="border-t-2 border-emerald pt-5"><h2 className="display text-heading">{o.t}</h2><p className="mt-3 text-muted">{o.b}</p><Link href={o.href} className="link-line mt-4 inline-block py-1 font-semibold text-emerald">{o.l}</Link></div>)}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div><h2 className="display text-title">Gatherings</h2><div className="mt-8 border-b border-line">{events.map((e) => <EventCard key={e.slug} event={e} state={e.state} />)}</div></div>
          <div>
            <h2 className="display text-title">Who leads</h2>
            <ul className="mt-8 divide-y divide-line border-y border-line">{leaders.map((m) => <li key={m.role} className="py-4"><p className="text-lg font-semibold">{m.name}</p><p className="text-muted">{m.role}</p></li>)}</ul>
            <ConfirmNote className="mt-6">Names are from the Society&apos;s flyers. Each sister should agree before her name appears here.</ConfirmNote>
          </div>
        </div>
      </section>

      <section id="ask" className="bg-sage">
        <div className="shell section grid gap-x-20 gap-y-10 lg:grid-cols-2">
          <div><h2 className="display text-title">Speak to a sister</h2><p className="mt-5 max-w-[42ch] text-lg text-ink/85">If you would rather a sister answered, say so in the message and wait for her reply before you share anything private.</p><ConfirmNote className="mt-8">An approved number or email for sisters&apos; enquiries. Until then these go to the main MSSN EKSU line.</ConfirmNote></div>
          <div className="rounded-[1.5rem] bg-white p-5 sm:p-9"><RequestForm kinds={sistersRequests} legend="" /></div>
        </div>
      </section>
    </>
  );
}
