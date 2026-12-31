import type { Metadata } from "next";
import Link from "next/link";
import { OpportunityExplorer } from "@/components/opportunities/opportunity-explorer";
import { PageHero } from "@/components/shared/page-hero";
import { opportunities } from "@/data/opportunities";
import { getNow } from "@/lib/content";

export const metadata: Metadata = { title: "Opportunities", description: "Scholarships, training, competitions and volunteering for students at EKSU, each with a link to the people who run it." };

export default async function OpportunitiesPage() {
  return (
    <>
      <PageHero title="Open doors" lead="Scholarships, training, competitions and places to serve. Every one links to the people who run it." />
      <section className="bg-white">
        <div className="shell pb-24 pt-10 md:pb-32 md:pt-14">
          <OpportunityExplorer items={opportunities} renderedAt={await getNow()} />
          <div className="mt-14 grid gap-x-16 gap-y-8 md:grid-cols-2">
            <div><h2 className="display text-heading">Before you apply</h2><p className="mt-3 max-w-[50ch] text-muted">A real scholarship does not ask you to pay to apply, and it does not need your bank PIN. Use the official website, and show someone you trust if anything feels wrong.</p></div>
            <div><h2 className="display text-heading">Seen one we missed?</h2><p className="mt-3 max-w-[50ch] text-muted">Send the official link and the closing date. We check each one before it goes up. <Link href="/contact" className="link-line font-semibold text-emerald">Tell us about it</Link></p></div>
          </div>
        </div>
      </section>
    </>
  );
}
