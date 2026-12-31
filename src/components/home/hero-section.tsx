import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchMask, ArchOutline } from "@/components/ornament/arch";
import { PhotoCredit } from "@/components/shared/photo";
import { Button, ButtonSeat } from "@/components/ui/button";
import { photos } from "@/data/images";
import { heroVerse } from "@/lib/content";
import { site } from "@/config/site";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;
/** Outlines step outward like the reveals of a deep doorway. */
const reveals = [
  { inset: "-5% -6%", o: 0.75 }, { inset: "-11% -13%", o: 0.42 }, { inset: "-18% -21%", o: 0.24 }, { inset: "-26% -30%", o: 0.13 },
];

export function HeroSection() {
  const photo = photos.hero;
  return (
    <section className="relative isolate overflow-x-clip bg-emerald text-ivory">
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <div className="khatam absolute inset-y-0 right-0 w-full text-gold/[0.2] lg:w-[64%]" style={{ maskImage: "url(/patterns/khatam.svg), radial-gradient(ellipse 60% 75% at 62% 55%, #000 20%, transparent 100%)", maskSize: "72px, 100% 100%", maskComposite: "intersect" }} />
      </div>

      <div className="shell grid lg:min-h-[min(46rem,calc(100svh-7.75rem))] lg:grid-cols-[minmax(0,1.32fr)_minmax(0,1fr)] lg:gap-10">
        <div className="flex flex-col justify-center pb-9 pt-8 sm:pt-16 lg:py-16">
          <p className="rise text-[0.95rem] font-medium leading-snug text-gold-light">
            {site.legalName}
            <span className="block text-ivory/75">{site.branch}</span>
          </p>
          <h1 className="display relative z-10 mt-4 whitespace-nowrap text-hero sm:mt-8 lg:text-[min(6.7vw,11.6svh,7rem)] lg:leading-[0.94]">
            <span className="line-up"><span style={d(80)}>Rooted in Faith.</span></span>
            <span className="line-up"><span style={d(200)} className="text-gold-light">United in Purpose.</span></span>
          </h1>
          <p className="rise mt-5 max-w-[46ch] text-[1.0625rem] leading-relaxed text-ivory/85 sm:mt-8 sm:text-lg" style={d(360)}>
            A welcoming community where Muslim students grow in faith, pursue knowledge and build lasting friendships at Ekiti State University.
          </p>
          <div className="rise mt-6 flex flex-col gap-3 xs:flex-row xs:flex-wrap sm:mt-9" style={d(460)}>
            <Button asChild variant="gold" size="lg" className="justify-between gap-5 pr-2"><Link href="/about">Explore our community<ButtonSeat className="bg-emerald text-gold-light"><ArrowRight /></ButtonSeat></Link></Button>
            <Button asChild variant="outline" size="lg"><Link href="/events">Upcoming programmes</Link></Button>
          </div>
        </div>

        {/* The doorway. Its foot steps over the threshold into the next section. */}
        <div className="relative mx-auto w-[min(62%,24rem)] self-end sm:w-[24rem] lg:mx-0 lg:mb-[-4.5rem] lg:w-full lg:max-w-[29rem] lg:justify-self-center">
          <div aria-hidden className="absolute inset-0 overflow-visible text-gold [clip-path:inset(-60%_-60%_0_-60%)] lg:[clip-path:inset(-60%_-60%_4.5rem_-60%)]">
            {reveals.map((r, i) => (
              <div key={i} className="absolute" style={{ inset: r.inset, opacity: r.o }}><ArchOutline animate="load" strokeWidth={0.35} /></div>
            ))}
          </div>
          <div className="open-arch relative" style={d(180)}>
            <ArchMask className="relative aspect-[4/5] bg-emerald-dark">
              <Image src={photo.src} alt={photo.alt} fill preload fetchPriority="high" sizes="(min-width: 1024px) 464px, (min-width: 640px) 384px, 78vw" className="settle object-cover object-[50%_72%]" />
            </ArchMask>
          </div>
        </div>
      </div>

      <div className="border-t border-ivory/15 bg-emerald-dark lg:relative lg:-z-[5]">
        <div className="shell flex flex-col gap-x-8 gap-y-1 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex flex-wrap items-center gap-x-5">
            <span lang="ar" dir="rtl" className="arabic text-[1.45rem] !leading-[1.9] text-gold-light">{heroVerse.arabic}</span>
            <span className="text-sm text-ivory/80">{heroVerse.translation} <span className="whitespace-nowrap text-ivory/60">{heroVerse.reference}</span></span>
          </p>
          <p className="text-xs text-ivory/65 lg:mr-[44%] lg:max-w-[15rem] lg:text-right">Sultan Qaboos Grand Mosque, Muscat. <PhotoCredit photo={photo} /></p>
        </div>
      </div>
    </section>
  );
}
