import type { Metadata } from "next";
import Link from "next/link";
import { photos } from "@/data/images";
import { freshersFaq } from "@/data/freshers";
import { FreshersJourney } from "@/components/freshers/journey";
import { OnboardingChecklist } from "@/components/freshers/onboarding-checklist";
import { places } from "@/data/weekly";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { Faq } from "@/components/shared/faq";
import { Photo } from "@/components/shared/photo";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "New to EKSU?", description: "A guided welcome and a first-session checklist for new Muslim students at Ekiti State University." };

const pending = [
  { title: "Places to pray", body: `${places.miniMasjid.name}: ${places.miniMasjid.directions.charAt(0).toLowerCase() + places.miniMasjid.directions.slice(1)} There is also the ${places.centralMosque.name}. Ask us if you need directions.` },
  { title: "Freshers' Orientation", body: "This session's orientation was set for 5 December 2026 at Science Twin Hall. If you arrived later, come to Usrah Class on any Sunday and introduce yourself." },
];

export default function FreshersPage() {
  return (
    <>
      <FreshersJourney />
      <section id="checklist" className="bg-white"><div className="shell section"><OnboardingChecklist /></div></section>

      <section className="bg-sage">
        <div className="shell section">
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center">
            <Photo photo={photos.congregation} sizes="(min-width:1024px) 52vw, 100vw" fill imageClassName="aspect-[4/3] [&_img]:object-[50%_70%]" />
            <div><h2 className="display text-title">Friends come from showing up</h2><p className="mt-5 max-w-[48ch] text-lg text-ink/85">Sit next to someone at a programme. Stand next to them in prayer. Go once, then go again the next week.</p><div className="mt-7 flex flex-wrap gap-3"><Button asChild><Link href="/events">See what&apos;s coming up</Link></Button><Button asChild variant="outline"><Link href="/programmes#week">Weekly programmes</Link></Button></div></div>
          </div>
          <div className="mt-16 grid gap-x-16 border-t border-forest/25 md:grid-cols-2">{pending.map((p) => <div key={p.title} className="pt-8"><h3 className="display text-heading">{p.title}</h3><p className="mt-2 max-w-[46ch] text-ink/85">{p.body}</p></div>)}</div>
          <ConfirmNote className="mt-10">Prayer places come from current flyers. Please add places near other faculties and hostels, and any official WhatsApp group link.</ConfirmNote>
        </div>
      </section>

      <section className="bg-white">
        <div className="shell section grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          <div><h2 className="display text-title">You might be wondering</h2><p className="mt-5 max-w-[36ch] text-muted">If your question isn&apos;t here, <Link href="/contact" className="link-line font-semibold text-emerald">ask us</Link>. Nobody will mind.</p></div>
          <Faq items={freshersFaq} />
        </div>
      </section>
    </>
  );
}
