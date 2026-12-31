import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchOutline } from "@/components/ornament/arch";
import { Button } from "@/components/ui/button";
import { givingVerse } from "@/lib/content";

const causes = ["Islamic programmes", "Student welfare", "Educational sponsorship", "Community initiatives", "Da'wah activities"];

export function SupportSection() {
  return (
    <section aria-labelledby="support-title" className="bg-ivory">
      <div className="shell section grid items-center gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <figure className="hidden md:block relative mx-auto w-full max-w-[27rem] text-gold">
          <div className="unveil relative aspect-[4/5]">
            <div className="absolute inset-0 bg-emerald" style={{ clipPath: "url(#arch)" }}><div className="khatam absolute inset-0 text-gold/20" /></div>
            <ArchOutline className="inset-[3.5%] size-[93%]" />
            <blockquote className="absolute inset-x-[13%] bottom-[9%] top-[31%] flex flex-col justify-end text-ivory">
              <p className="display text-[clamp(1.35rem,1.05rem+1.3vw,1.85rem)] leading-[1.22]">{givingVerse.translation}</p>
              <footer className="mt-5 text-sm text-gold-light">{givingVerse.reference}, {givingVerse.translator}</footer>
            </blockquote>
          </div>
        </figure>
        <div>
          <h2 id="support-title" className="display text-title">Help a student stay, learn and grow</h2>
          <p className="mt-4 max-w-[50ch] md:mt-6 md:text-lg leading-relaxed text-muted">When you support MSSN EKSU, you stand behind students you may never meet. Your giving can go towards:</p>
          <ul className="mt-5 border-b border-line max-md:flex max-md:flex-wrap max-md:gap-x-5 max-md:gap-y-1 max-md:border-0 md:mt-6">
            {causes.map((c) => <li key={c} className="display text-xl md:border-t md:border-line md:py-3 md:text-2xl">{c}</li>)}
          </ul>
          <Button asChild size="lg" className="mt-6 md:mt-9"><Link href="/donate">Support MSSN EKSU<ArrowRight aria-hidden /></Link></Button>
        </div>
      </div>
    </section>
  );
}
