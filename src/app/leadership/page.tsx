import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { administrations } from "@/data/organisation";
import { ArchMask, ArchOutline } from "@/components/ornament/arch";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import type { Administration, ExecutiveRole } from "@/types/content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Leadership", description: "The offices that serve MSSN EKSU and the people who hold them." };

function Portrait({ m, className, sizes }: { m: ExecutiveRole; className?: string; sizes: string }) {
  return (
    <div className={cn("relative aspect-[4/5] text-gold", className)}>
      <ArchMask className="absolute inset-0 bg-sage">
        {m.photo ? <Image src={m.photo.src} alt={m.photo.alt} fill sizes={sizes} className="object-cover" /> : <div aria-hidden className="khatam absolute inset-0 text-forest/20" />}
      </ArchMask>
      <ArchOutline className="inset-[4%] size-[92%] opacity-80" />
    </div>
  );
}

function AdministrationRecord({ a }: { a: Administration }) {
  const parts: [string, string[] | undefined][] = [
    ["Staff advisers", a.staffAdvisers], ["Committees", a.committees?.map((c) => (c.chair ? `${c.name}, led by ${c.chair}` : c.name))],
    ["Projects", a.projects], ["Achievements", a.achievements],
  ];
  const missing = parts.filter(([, v]) => !v?.length).map(([k]) => k.toLowerCase());
  return (
    <li className="grid gap-x-16 gap-y-4 border-t border-line py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <h3 className="display text-heading text-emerald">{a.session}</h3>
      <div>
        <ul>{a.members.map((m) => <li key={m.role} className="text-lg"><span className="font-semibold">{m.name}</span>, {m.role}</li>)}</ul>
        {parts.map(([k, v]) => v?.length ? <div key={k} className="mt-4"><h4 className="font-semibold">{k}</h4><ul className="text-muted">{v.map((x) => <li key={x}>{x}</li>)}</ul></div> : null)}
        {a.reports?.map((r) => <a key={r.href} href={r.href} className="link-line mt-3 inline-block font-semibold text-emerald">{r.title}</a>)}
        <p className="mt-3 text-sm text-muted">Still missing: the other executives, {missing.join(", ")}.</p>
      </div>
    </li>
  );
}

export default function LeadershipPage() {
  const current = administrations.find((a) => a.current)!;
  const previous = administrations.filter((a) => !a.current);
  const [ameer, ...others] = current.members;
  return (
    <>
      <PageHero title="Those who serve" lead="Leadership in MSSN EKSU is a trust, held for a time and then handed on." />
      <section className="bg-white">
        <div className="shell section pt-16">
          <ConfirmNote className="mb-12">Names and offices are copied from the Society&apos;s flyers of November and December 2026. Please check spellings, add the offices that are missing, and make sure each person agrees to be listed.</ConfirmNote>
          <div className="grid gap-x-16 gap-y-10 md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] md:items-center">
            <Portrait m={ameer} sizes="304px" className="max-w-[17rem] md:max-w-none" />
            <div>
              <p className="text-muted">{current.session} session</p>
              <h2 className="display mt-1 text-title text-emerald">{ameer.name ?? "Name to be announced"}</h2>
              <p className="mt-3 text-xl font-semibold">{ameer.role}</p>
              <p className="mt-2 max-w-[44ch] text-lg text-muted">{ameer.responsibilities}</p>
            </div>
          </div>
          <h2 className="display mt-20 text-heading md:mt-28">The executive council</h2>
          <ul className="mt-8 grid border-b border-line sm:grid-cols-2 sm:gap-x-12">
            {others.map((m) => (
              <li key={m.role} className="flex items-center gap-6 border-t border-line py-5">
                <Portrait m={m} sizes="72px" className="w-[4.5rem] shrink-0" />
                <div><h3 className="text-lg font-semibold leading-snug">{m.name ?? <span className="text-muted">Name to be announced</span>}</h3><p>{m.role}</p><p className="mt-1 text-sm text-muted">{m.responsibilities}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="archive" className="bg-ivory">
        <div className="shell section">
          <SectionHeading title="Previous administrations" lead="One record for each session. We add only what someone can show or confirm." />
          <ol className="mt-10 border-b border-line">
            {previous.map((a) => <AdministrationRecord key={a.session} a={a} />)}
          </ol>
          <p className="mt-8 max-w-[54ch] text-lg text-muted">Did you serve, or keep a list? <Link href="/alumni" className="link-line font-semibold text-emerald">Send us a record</Link>.</p>
        </div>
      </section>
    </>
  );
}
