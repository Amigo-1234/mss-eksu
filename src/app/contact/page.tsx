import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { MessageComposer } from "@/components/contact/message-composer";
import { MapPin } from "lucide-react";
import { ContactList } from "@/components/shared/contact-list";
import { ConfirmNote } from "@/components/shared/confirm-note";
export const metadata: Metadata = { title: "Contact", description: "Call, message or write to MSSN EKSU." };
export default function ContactPage() {
  return (
    <section className="bg-ivory">
      <div className="shell grid gap-x-20 gap-y-14 pb-24 pt-12 md:pb-32 md:pt-20 lg:grid-cols-2">
        <div>
          <h1 className="display text-title text-emerald">Tell us how we can help</h1>
          <p className="mt-6 max-w-[44ch] text-lg text-muted">New students, old members, parents, lecturers, anyone. Write as you would to a friend.</p>
          <ContactList className="mt-10" itemClassName="border-t border-line py-4" iconClassName="bg-sage text-emerald group-hover/way:bg-emerald group-hover/way:text-white" valueClassName="display text-[clamp(1.4rem,1.1rem+1.4vw,2rem)] leading-tight transition-colors group-hover/way:text-forest" />
          <p className="flex items-center gap-3.5 border-y border-line py-4 font-semibold"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage text-emerald"><MapPin aria-hidden className="size-[1.15rem]" /></span>Ekiti State University, {site.city}</p>
          <ConfirmNote className="mt-7">The phone number, email and Instagram name come from the current flyers. The WhatsApp number comes from the old website, so please confirm which number to use. Links for Facebook, YouTube and TikTok are still needed.</ConfirmNote>
        </div>
        <div className="border border-line bg-white p-5 shadow-lift sm:p-9 lg:self-start"><h2 className="display mb-6 text-heading">Write a message</h2><Suspense fallback={<p role="status" className="min-h-[30rem] text-muted">Loading the form</p>}><MessageComposer /></Suspense></div>
      </div>
    </section>
  );
}
