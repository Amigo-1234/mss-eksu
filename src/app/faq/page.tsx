import type { Metadata } from "next";
import Link from "next/link";
import { generalFaq } from "@/data/organisation";
import { Faq } from "@/components/shared/faq";
import { PageHero } from "@/components/shared/page-hero";
export const metadata: Metadata = { title: "Common questions", description: "Quick answers about MSSN EKSU, prayer times, giving and privacy." };
export default function FaqPage() {
  return (
    <>
      <PageHero tone="sage" title="Common questions" lead={<>Can&apos;t find yours? <Link href="/contact" className="link-line font-semibold text-emerald">Ask us directly</Link>.</>} />
      <section className="bg-white"><div className="shell section space-y-16">{generalFaq.map((g) => <div key={g.group} className="grid gap-x-20 gap-y-4 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]"><h2 className="display text-heading text-emerald">{g.group}</h2><Faq items={g.items} /></div>)}</div></section>
    </>
  );
}
