import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArchOutline } from "@/components/ornament/arch";
import { Button } from "@/components/ui/button";
import { givingVerse } from "@/lib/content";

const causes = ["Islamic programmes", "Student welfare", "Educational sponsorship", "Community initiatives", "Da'wah activities"];

export function SupportSection() {
  return (
    <section aria-labelledby="support-title" className="bg-ivory">
      <div className="shell section grid items-center gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <figure className="relative mx-auto w-full max-w-[27rem] text-gold">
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
          <p className="mt-6 max-w-[50ch] text-lg leading-relaxed text-muted">When you support MSSN EKSU, you stand behind students you may never meet. Your giving can go towards:</p>
          <ul className="mt-6 border-b border-line">
            {causes.map((c) => <li key={c} className="display border-t border-line py-3 text-2xl">{c}</li>)}
          </ul>
          <Button asChild size="lg" className="mt-9"><Link href="/donate">Support MSSN EKSU<ArrowRight aria-hidden /></Link></Button>
        </div>
      </div>
    </section>
  );
}
