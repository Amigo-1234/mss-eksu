import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { mission, nationalHistory, objectives, values, vision } from "@/data/organisation";
import { campus, photos } from "@/data/images";
import { ArchMask, ArchOutline } from "@/components/ornament/arch";
import { StarRule } from "@/components/ornament/divider";
import { Photo, PhotoCredit } from "@/components/shared/photo";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { HistoryTimeline } from "@/components/about/history-timeline";

export const metadata: Metadata = { title: "About us", description: "Who MSSN EKSU is, what it works for, and the national Society it belongs to." };

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-clip bg-ivory">
        <div className="shell grid gap-x-16 gap-y-12 pb-16 pt-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:pb-24 lg:pt-20">
          <div>
            <h1 className="display rise text-title text-emerald">A home for Muslim students at EKSU</h1>
            <div className="rise mt-7 max-w-[54ch] space-y-5 text-lg leading-relaxed text-ink/85" style={{ "--d": "100ms" } as React.CSSProperties}>
              <p>MSSN EKSU is the Ekiti State University branch of the Muslim Students&apos; Society of Nigeria. It brings students together across faculties, levels and backgrounds through their faith.</p>
              <p>We pray together, study together and look out for one another. Some members arrive knowing a great deal about Islam. Others are just beginning. Both belong here.</p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[24rem] text-gold">
            <div className="open-arch relative" style={{ "--d": "120ms" } as React.CSSProperties}>
              <ArchMask className="relative aspect-[4/5]"><Image src={photos.arcade.src} alt={photos.arcade.alt} fill preload sizes="(min-width:1024px) 384px, 90vw" className="settle object-cover object-[50%_40%]" /></ArchMask>
              <ArchOutline className="-inset-3 size-[calc(100%+1.5rem)]" />
            </div>
            <p className="mt-7 text-[0.8125rem] text-muted">{photos.arcade.caption} <PhotoCredit photo={photos.arcade} /></p>
          </div>
        </div>
      </section>

      <section aria-label="Mission and vision" className="bg-emerald text-ivory">
        <div className="shell section grid gap-x-20 gap-y-14 md:grid-cols-2">
          {[{ t: "Our mission", b: mission }, { t: "Our vision", b: vision }].map((x) => (
            <div key={x.t}>
              <h2 className="text-lg font-semibold text-gold-light">{x.t}</h2>
              <p className="display mt-4 text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] leading-[1.18]">{x.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="history" className="bg-white">
        <div className="shell section">
          <SectionHeading title="It began with three students in Lagos" lead="In the early 1950s, many Muslim pupils studied in schools run by Christian missions. They often found it hard to keep their faith, and some were pressed to change their names or their religion. A group of students decided that Muslims in school needed one another." />
          <p className="mt-4 text-muted">This is the history of the national Society, not of the EKSU branch.</p>
          <HistoryTimeline items={nationalHistory} />
          <div className="mt-16 grid gap-x-16 gap-y-8 border-t border-line pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
            <h3 className="display text-heading">What the Society became</h3>
            <div className="max-w-[62ch] space-y-5 text-ink/85">
              <p>MSSN grew into a meeting place for Muslims across ethnic and regional lines. It gave generations of students the confidence to be known as Muslims, and it led the way in encouraging educated Muslim women to wear the hijab.</p>
              <p>Its members have gone on to serve in public life, in education and in most of Nigeria&apos;s leading Islamic organisations. The Society also had a part in founding international bodies, including the International Islamic Federation of Student Organizations and the World Assembly of Muslim Youth.</p>
              <ConfirmNote>These claims come from the About page of the existing website. A citation for each would strengthen them.</ConfirmNote>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone">
        <div className="shell section grid gap-x-16 gap-y-12 lg:grid-cols-2 lg:items-center">
          <Photo photo={campus.building} sizes="(min-width:1024px) 45vw, 100vw" />
          <div>
            <SectionHeading title="The EKSU chapter is still being written" lead="The story of our own branch has not been published before. We would rather leave this space open than guess." />
            <p className="mt-5 max-w-[54ch] text-ink/85">If you were a member, an executive or a staff adviser, tell us what you remember: the year the branch began, the first Ameer, the programmes that mattered. Photographs are especially welcome.</p>
            <Button asChild className="mt-7"><Link href="/contact?topic=history">Share your memories</Link></Button>
            <ConfirmNote className="mt-7">Founding date, founding members and milestones of the EKSU branch.</ConfirmNote>
          </div>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="shell section">
          <SectionHeading title="What we work for" />
          <ul className="mt-10 grid gap-x-14 border-b border-line md:grid-cols-2">
            {objectives.map((o) => (
              <li key={o.title} className="reveal border-t border-line py-6"><h3 className="text-xl font-semibold">{o.title}</h3><p className="mt-1.5 max-w-[52ch] text-muted">{o.body}</p></li>
            ))}
          </ul>
          <StarRule className="my-16 md:my-24" />
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
            <h2 className="display text-heading">What we hold to</h2>
            <dl className="space-y-5">
              {values.map((v) => (
                <div key={v.title} className="grid gap-x-8 sm:grid-cols-[11rem_minmax(0,1fr)] sm:items-baseline"><dt className="display text-3xl text-forest">{v.title}</dt><dd className="text-lg text-muted">{v.body}</dd></div>
              ))}
            </dl>
          </div>
          <ConfirmNote className="mt-10">These five values are drawn from the mission text on the existing website. The executives should confirm the wording.</ConfirmNote>
          <div className="mt-14 flex flex-wrap gap-3"><Button asChild><Link href="/leadership">Meet the leadership</Link></Button><Button asChild variant="outline"><Link href="/programmes">See our programmes</Link></Button></div>
        </div>
      </section>
    </>
  );
}
