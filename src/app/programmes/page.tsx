import type { Metadata } from "next";
import Link from "next/link";
import { programmeAreas } from "@/data/programmes";
import { places, taleemSubjects } from "@/data/weekly";
import { WeeklySchedule } from "@/components/events/weekly-schedule";
import { PageHero } from "@/components/shared/page-hero";
import { Photo } from "@/components/shared/photo";
import { Button } from "@/components/ui/button";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Programmes", description: "Worship, learning, welfare and service: what MSSN EKSU does and how to join in." };

const Links = ({ links }: { links: { label: string; href: string }[] }) => (
  <p className="mt-5 flex flex-wrap gap-x-7 gap-y-2">{links.map((l) => <Link key={l.href} href={l.href} className="link-line py-1 font-semibold text-emerald">{l.label}</Link>)}</p>
);

export default function ProgrammesPage() {
  return (
    <>
      <PageHero tone="sage" title="There is a place for you in the work" lead="Come to listen, come to help, or come because a friend asked you. These are the areas the Society works in.">
        <Button asChild><Link href="/events">See dated events</Link></Button>
      </PageHero>
      <section id="week" className="bg-ivory">
        <div className="shell section">
          <h2 className="display text-title">Every week</h2>
          <WeeklySchedule className="mt-10 border-b border-line" />
          <div className="mt-14 grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div>
              <h3 className="display text-heading">Coordinated Ta&apos;leem</h3>
              <p className="mt-3 max-w-[44ch] text-lg text-muted">Five subjects for every Muslim student at EKSU. The timetable and venue will be added when they are published.</p>
            </div>
            <dl className="border-b border-line">{taleemSubjects.map((t) => <div key={t.name} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-5 border-t border-line py-3.5 sm:grid-cols-[10rem_minmax(0,1fr)]"><dt className="font-semibold">{t.name}</dt><dd className="text-muted">{t.meaning}</dd></div>)}</dl>
          </div>
          <p className="mt-12 max-w-[60ch]"><strong>Finding the {places.miniMasjid.name}:</strong> {places.miniMasjid.directions.charAt(0).toLowerCase() + places.miniMasjid.directions.slice(1)}</p>
        </div>
      </section>
      <section className="bg-white">
        <div className="shell py-10 md:py-16">
          {programmeAreas.map((p, i) => (
            <article key={p.id} id={p.id} className={cn("grid gap-x-16 gap-y-6 border-t border-line py-10 first:border-t-0 md:py-14", p.image ? "md:grid-cols-2 md:items-center" : "md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-baseline")}>
              {p.image && <Photo photo={p.image} sizes="(min-width:768px) 46vw, 100vw" fill imageClassName="aspect-[4/3]" className={cn("unveil", i % 2 === 1 && "md:order-2")} />}
              {p.image ? (
                <div><h2 className="display text-title">{p.title}</h2><p className="mt-4 max-w-[48ch] text-lg text-muted">{p.body}</p><Links links={p.links} /></div>
              ) : (
                <><h2 className="display text-title">{p.title}</h2><div><p className="max-w-[52ch] text-lg text-muted">{p.body}</p><Links links={p.links} /></div></>
              )}
            </article>
          ))}
          <ConfirmNote>Weekly days, times and places come from flyers posted in November and December 2026. Please confirm they still hold in the new year.</ConfirmNote>
        </div>
      </section>
      <section id="volunteer" className="bg-emerald text-ivory">
        <div className="shell section grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-end">
          <div><h2 className="display text-title">Bring what you&apos;re good at</h2><p className="mt-5 max-w-[52ch] text-lg text-ivory/85">Design, writing, recitation, tutoring, photography, cooking, sound. Tell us what you can do and how much time you have.</p></div>
          <Button asChild variant="gold" size="lg" className="justify-self-start lg:justify-self-end"><Link href="/contact?topic=volunteer">Offer your time</Link></Button>
        </div>
      </section>
    </>
  );
}
