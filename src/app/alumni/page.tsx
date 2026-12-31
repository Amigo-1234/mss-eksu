import type { Metadata } from "next";
import Link from "next/link";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { Photo } from "@/components/shared/photo";
import { RequestForm } from "@/components/shared/request-form";
import { campus } from "@/data/images";
import { administrations } from "@/data/organisation";
import { alumniRequests } from "@/data/requests";
import { plural } from "@/lib/utils";

export const metadata: Metadata = { title: "Alumni", description: "How former members of MSSN EKSU can mentor, sponsor and help record its history." };

const ways = [
  { t: "An hour", b: "Talk a final-year student through your first job, or read a CV." },
  { t: "A skill", b: "Teach one session: writing, interviews, code, a trade." },
  { t: "A gift", b: "Keep someone in school, or put books in a room where they are used." },
  { t: "A memory", b: "The name of an Ameer, a programme, a photograph. Nobody else may have it." },
];
export default function AlumniPage() {
  const past = administrations.filter((a) => !a.current);
  return (
    <>
      <section className="bg-ivory">
        <div className="shell grid gap-x-16 gap-y-10 pb-16 pt-12 md:pt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:pb-24">
          <div><h1 className="display rise text-title text-emerald">You left. The door did not close.</h1><p className="rise mt-6 max-w-[46ch] text-lg text-muted" style={{ "--d": "90ms" } as React.CSSProperties}>Someone at EKSU is sitting where you sat, with the same worries. You know things that would save them a year.</p></div>
          <Photo photo={campus.building} sizes="(min-width:1024px) 52vw, 100vw" fill preload imageClassName="aspect-[3/2]" />
        </div>
      </section>
      <section className="bg-emerald text-ivory">
        <div className="shell section"><h2 className="display text-title">What you could give</h2>
          <dl className="mt-10 grid gap-x-16 border-b border-ivory/20 md:grid-cols-2">{ways.map((w) => <div key={w.t} className="grid gap-x-8 gap-y-1 border-t border-ivory/20 py-7 sm:grid-cols-[9rem_minmax(0,1fr)] sm:items-baseline"><dt className="display text-4xl text-gold-light">{w.t}</dt><dd className="text-lg text-ivory/85">{w.b}</dd></div>)}</dl>
        </div>
      </section>
      <section className="bg-white">
        <div className="shell section grid gap-x-20 gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div>
            <h2 className="display text-title">Help us remember</h2>
            <p className="mt-5 max-w-[46ch] text-lg text-muted">We have a record of {plural(past.length, "past administration")}, and no more than a name for each. The rest is in people&apos;s phones and photo albums.</p>
            <ul className="mt-7 divide-y divide-line border-y border-line">{past.map((a) => <li key={a.session} className="py-4"><p className="font-semibold">{a.session}</p><p className="text-muted">{a.members.map((m) => `${m.name}, ${m.role}`).join(". ")}</p></li>)}</ul>
            <Link href="/leadership#archive" className="link-line mt-6 inline-block py-1 font-semibold text-emerald">The leadership record</Link>
            <ConfirmNote className="mt-8">Whether an alumni association exists, who runs it, and how it prefers to be reached.</ConfirmNote>
          </div>
          <div className="rounded-[1.5rem] border border-line p-5 shadow-lift sm:p-9 lg:self-start"><h2 className="display mb-6 text-heading">Get in touch</h2><RequestForm kinds={alumniRequests} legend="I would like to" /></div>
        </div>
      </section>
    </>
  );
}
