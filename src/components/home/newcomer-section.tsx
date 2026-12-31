import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { campus } from "@/data/images";
import { ArchMask, ArchOutline } from "@/components/ornament/arch";
import { PhotoCredit } from "@/components/shared/photo";
import { Button, ButtonSeat } from "@/components/ui/button";

export function NewcomerSection() {
  return (
    <section aria-labelledby="new-title" className="overflow-clip bg-sage">
      <div className="shell grid gap-x-16 gap-y-8 pt-[var(--section,5rem)] md:pt-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
        <div className="lg:pb-28">
          <h2 id="new-title" className="display text-title text-emerald">First year? Walk through it with us.</h2>
          <p className="mt-4 max-w-[48ch] md:mt-6 md:text-lg text-ink/85">Ten short steps: your department, where to pray, who to ask, what to join. At the end you have a plan for your first weeks.</p>
          <div className="mt-6 flex md:mt-8 flex-wrap items-center gap-x-7 gap-y-4"><Button asChild size="lg" className="pr-2.5"><Link href="/freshers">Begin the journey<ButtonSeat className="bg-gold-light text-emerald-dark"><ArrowRight /></ButtonSeat></Link></Button><Link href="/freshers#checklist" className="link-line py-1 font-semibold text-emerald">First-session checklist</Link></div>
          <p className="mt-5 text-[0.8125rem] md:mt-10 text-muted">{campus.gate.caption} <PhotoCredit photo={campus.gate} /></p>
        </div>
        <div className="relative mx-auto w-full max-w-[15rem] md:max-w-[26rem] text-gold"><ArchMask className="relative aspect-[1/1.12]"><Image src={campus.gate.src} alt={campus.gate.alt} fill sizes="(min-width:1024px) 416px, 90vw" className="object-cover object-[47%_50%]" /></ArchMask><ArchOutline className="-inset-3 size-[calc(100%+1.5rem)]" /></div>
      </div>
    </section>
  );
}
