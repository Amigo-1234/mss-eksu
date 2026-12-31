import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/shared/faq";
import { PageHero } from "@/components/shared/page-hero";
import { RequestForm } from "@/components/shared/request-form";
import { freshersFaq } from "@/data/freshers";
import { generalFaq } from "@/data/organisation";
import { askRequests } from "@/data/requests";

export const metadata: Metadata = { title: "Ask MSSN", description: "Send a question to a person at MSSN EKSU." };

export default function AskPage() {
  return (
    <>
      <PageHero tone="sage" title="Ask. A person will answer." lead="No chatbot and no ticket number. Choose what it is about and we will tell you where it goes." />
      <section className="bg-white">
        <div className="shell section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
          <div className="max-w-[42rem]"><h2 className="sr-only">Your question</h2><RequestForm kinds={askRequests} legend="What is it about?" /></div>
          <div>
            <h2 className="display text-heading">Perhaps already answered</h2>
            <div className="mt-4"><Faq items={[...generalFaq[0].items.slice(1), generalFaq[1].items[0], freshersFaq[1]]} /></div>
            <p className="mt-6 flex flex-wrap gap-x-8 gap-y-2"><Link href="/faq" className="link-line py-1 font-semibold text-emerald">All common questions</Link><Link href="/welfare" className="link-line py-1 font-semibold text-emerald">I need help, not an answer</Link></p>
          </div>
        </div>
      </section>
    </>
  );
}
