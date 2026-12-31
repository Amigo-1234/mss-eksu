import type { Metadata } from "next";
import { Suspense } from "react";
import { donationFaq } from "@/data/donations";
import { DonationPanel } from "@/components/donate/donation-panel";
import { Faq } from "@/components/shared/faq";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { PageHero } from "@/components/shared/page-hero";
export const metadata: Metadata = { title: "Support us", description: "How giving to MSSN EKSU will work, and what it will support." };
export default function DonatePage() {
  return (
    <>
      <PageHero title="Stand behind a student" lead="Your giving can support Islamic programmes, student welfare, education, community work and da'wah." />
      <section className="bg-stone"><div className="shell pb-20 pt-6 md:pb-28 md:pt-14">
        <Suspense fallback={<div role="status" className="min-h-[40rem] bg-white p-10 text-muted">Loading giving options</div>}><DonationPanel /></Suspense>
        <ConfirmNote className="mt-8">The account matches on the flyer and on the old website. It still needs written confirmation from the executives before giving is switched on.</ConfirmNote>
      </div></section>
      <section className="bg-white"><div className="shell section grid gap-x-20 gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]"><h2 className="display text-title">Before you give</h2><Faq items={donationFaq} /></div></section>
    </>
  );
}
