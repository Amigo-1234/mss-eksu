import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Rosette } from "@/components/ornament/rosette";
import { Button } from "@/components/ui/button";
import { dawahWeekend as c } from "@/data/campaign";
import { surahs } from "@/lib/content";
import { naira } from "@/lib/utils";

export function CampaignFeature() {
  const luqman = surahs[c.memoryLane.surah - 1];
  return (
    <section aria-labelledby="dawah-title" className="relative isolate overflow-clip bg-burgundy text-cream">
      <div aria-hidden className="arcade-edge text-white" />
      <Rosette className="turn absolute -right-[42%] top-[4%] -z-10 w-[120%] text-champagne/15 sm:text-champagne/30 sm:-right-[18%] sm:w-[78%] lg:-right-[9%] lg:top-[-12%] lg:w-[58%]" />
      <div className="shell section pb-10 md:pb-20">
        <p className="text-lg font-semibold text-champagne">{c.session} {c.name}</p>
        <h2 id="dawah-title" className="display mt-5 text-[clamp(3rem,1.2rem+8.2vw,8.75rem)] leading-[0.88]">
          <span className="block">Didactic</span>
          <span className="block text-champagne sm:pl-[0.9em]">Perspicacity</span>
        </h2>
        <div className="mt-6 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <p className="max-w-[50ch] leading-relaxed text-cream/85">Teaching that helps people see clearly. This session&apos;s Da&apos;wah Weekend takes its passage from a father&apos;s advice to his son.</p>
          <div className="flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button asChild className="bg-champagne text-burgundy-dark hover:bg-cream"><Link href="/dawah-weekend">Explore Da&apos;wah Weekend<ArrowRight aria-hidden /></Link></Button>
            <Button asChild variant="outline" className="bg-burgundy hover:bg-wine"><Link href="/dawah-weekend#challenge">Learn about the 1K Challenge</Link></Button>
          </div>
        </div>
        <dl className="mt-14 hidden md:grid border-t border-champagne/35 md:mt-20 md:grid-cols-[1.25fr_1fr_1fr]">
          <div className="border-b border-champagne/35 py-7 md:border-b-0 md:border-r md:pr-8">
            <dt className="text-champagne">Memory Lane</dt>
            <dd className="mt-1 flex items-center justify-between gap-6">
              <span className="text-xl font-semibold">Surah Luqman,<br />verses 13–19</span>
              <span lang="ar" dir="rtl" className="arabic text-[2.6rem] !leading-[1.7] text-champagne">{luqman.arabicName}</span>
            </dd>
          </div>
          <div className="border-b border-champagne/35 py-7 md:border-b-0 md:border-r md:px-8">
            <dt className="text-champagne">1K Challenge</dt>
            <dd className="mt-2 text-xl font-semibold">Give {naira(c.challenge.minimum)} or more, and invite one more person</dd>
          </div>
          <div className="py-7 md:pl-8">
            <dt className="text-champagne">Fundraising budget</dt>
            <dd className="mt-2"><span className="text-xl font-semibold tabular-nums">{naira(c.budget)}</span><span className="mt-1 block text-sm text-cream/75">The planned cost, not the amount raised.</span></dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
