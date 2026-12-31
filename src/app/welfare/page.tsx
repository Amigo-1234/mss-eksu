import type { Metadata } from "next";
import Link from "next/link";
import { RequestForm } from "@/components/shared/request-form";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { welfareRequests } from "@/data/requests";
import { contact } from "@/config/site";

export const metadata: Metadata = { title: "Welfare", description: "How a Muslim student at EKSU can ask for help with money, housing, health or worry." };

const steps = [
  { t: "Say a little", b: "You do not have to explain everything. Start with what you need and how soon." },
  { t: "Someone replies", b: "An officer writes or calls back. Ask who else will know before you share anything private." },
  { t: "You decide together", b: "It may be food, a contribution, an introduction, or a person to sit with you." },
];
export default function WelfarePage() {
  return (
    <>
      <section className="bg-laterite text-ivory">
        <div className="shell grid gap-x-20 gap-y-12 pb-20 pt-14 md:pb-28 md:pt-24 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end">
          <h1 className="display rise text-[clamp(2.9rem,1.6rem+5.6vw,6rem)] leading-[0.95]">You are allowed to need help</h1>
          <p className="rise text-xl leading-relaxed text-ivory/90" style={{ "--d": "100ms" } as React.CSSProperties}>Money runs short. Rooms fall through. Some weeks are simply too heavy. Looking after one another is part of what the Society is for.</p>
        </div>
      </section>
      <section className="bg-ivory">
        <div className="shell section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <h2 className="display text-title">What happens when you ask</h2>
            <ol className="mt-8 border-b border-line">{steps.map((s, i) => <li key={s.t} className="grid grid-cols-[3rem_minmax(0,1fr)] border-t border-line py-5"><span aria-hidden className="display text-4xl leading-none text-gold-ink">{i + 1}</span><span><span className="block text-lg font-semibold">{s.t}</span><span className="block text-muted">{s.b}</span></span></li>)}</ol>
            <h2 className="display mt-14 text-heading">If it cannot wait</h2>
            <p className="mt-3 max-w-[48ch] text-lg text-muted">In danger, or seriously ill? Go to the nearest hospital or call the national emergency line, <a href="tel:112" className="link-line font-semibold text-emerald">112</a>. Then ring us on <a href={contact.phone.href} className="link-line font-semibold text-emerald">{contact.phone.value}</a>.</p>
            <p className="mt-5 max-w-[48ch] text-muted">The university also has a <a href="https://studentsaffairs.eksu.edu.ng/" target="_blank" rel="noopener" className="link-line font-semibold text-emerald">Students&apos; Affairs</a> office for accommodation and conduct.</p>
            <ConfirmNote className="mt-10">Who reads welfare messages, how private they are, and what help the branch can really offer. Until that is agreed, this page makes no promise of confidentiality.</ConfirmNote>
          </div>
          <div className="rounded-[1.5rem] border border-line bg-white p-5 shadow-lift sm:p-9 lg:self-start"><h2 className="display mb-6 text-heading">Start here</h2><RequestForm kinds={welfareRequests} legend="What is it about?" /></div>
        </div>
      </section>
      <section className="bg-sage"><div className="shell flex flex-wrap items-baseline justify-between gap-x-12 gap-y-4 py-12"><p className="display text-heading">Able to help someone else?</p><p className="flex flex-wrap gap-x-8 gap-y-2"><Link href="/donate" className="link-line py-1 font-semibold text-emerald">Support welfare</Link><Link href="/programmes#volunteer" className="link-line py-1 font-semibold text-emerald">Give your time</Link></p></div></section>
    </>
  );
}
