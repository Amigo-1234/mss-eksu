import type { Metadata } from "next";
import { NextLine } from "@/components/places/next-line";
import { PlaceFinder } from "@/components/places/place-finder";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { PageHero } from "@/components/shared/page-hero";
import { prayerLocations } from "@/data/locations";
import { getNow } from "@/lib/content";

export const metadata: Metadata = { title: "Prayer places", description: "Where to pray on the EKSU campus and in Ado-Ekiti, with directions." };

export default async function PrayerLocationsPage() {
  return (
    <>
      <PageHero tone="emerald" title="Where to pray" lead="On campus between lectures, and in town when you are away from it." aside={<NextLine renderedAt={await getNow()} />} />
      <section className="bg-ivory">
        <div className="shell pb-24 pt-10 md:pb-32 md:pt-14">
          <PlaceFinder places={prayerLocations} />
          <div className="mt-14 grid gap-x-16 gap-y-8 md:grid-cols-2">
            <div><h2 className="display text-heading">Two kinds of time</h2><p className="mt-3 max-w-[50ch] text-muted">The timetable on this website is calculated from the sun. It tells you when a prayer begins. A mosque sets its own time for jama&apos;ah and for Jumu&apos;ah. We will show those only when the mosque gives them.</p></div>
            <div><h2 className="display text-heading">Know another place?</h2><p className="mt-3 max-w-[50ch] text-muted">Hostels and faculties often have a small space that newcomers never hear about. Tell us and we will check it before adding it here.</p></div>
          </div>
          <ConfirmNote className="mt-12">Exact positions of the Mini Masjid and the Central Mosque, their jama&apos;ah and Jumu&apos;ah times, ablution areas, sisters&apos; spaces and step-free access.</ConfirmNote>
        </div>
      </section>
    </>
  );
}
