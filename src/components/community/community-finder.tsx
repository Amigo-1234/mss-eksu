"use client";
import { lowerFirst } from "@/lib/utils";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { academicResources } from "@/data/academic-resources";
import { communityFor } from "@/data/communities";
import { findDepartment } from "@/data/faculties";
import { weeklyProgrammes } from "@/data/weekly";
import { useMssn } from "@/hooks/use-mssn";
import { introduce, whatsappTo } from "@/lib/messages";
import { ArchOutline } from "@/components/ornament/arch";
import { SaveIcon } from "@/components/resources/save-button";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { Button } from "@/components/ui/button";
import { DepartmentPicker, type Academic } from "./department-picker";

export function CommunityFinder() {
  const query = useSearchParams();
  const { prefs, update, ready } = useMssn();
  const [picked, setPicked] = useState<Academic | null>(null);
  const asked = findDepartment(query.get("faculty"), query.get("department"));
  // Follow the visitor's last choice, then the link they arrived by, then what this device remembers.
  const [from, setFrom] = useState(query.toString());
  if (from !== query.toString()) { setFrom(query.toString()); setPicked(null); }
  const value: Academic = picked ?? (asked.faculty ? { faculty: asked.faculty.id, department: asked.department?.id ?? null, level: null } : { faculty: ready ? prefs.faculty : null, department: ready ? prefs.department : null, level: ready ? prefs.level : null });
  const { faculty, department } = findDepartment(value.faculty, value.department);
  const people = faculty ? communityFor(faculty.id, department?.id) : null;
  const resources = academicResources.filter((r) => faculty && r.faculties?.includes(faculty.id)).slice(0, 4);
  const mine = ready && !!department && prefs.department === department.id && prefs.level === value.level;
  const message = introduce(department?.name, value.level);

  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="display text-heading">Your department</h2>
        <div className="mt-5"><DepartmentPicker key={`${from}-${ready}`} value={value} onChange={setPicked} /></div>
      </div>
      <div aria-live="polite">
        {!faculty || !department ? (
          <div className="relative flex min-h-[24rem] items-end overflow-hidden rounded-[1.5rem] bg-sage p-8 lg:min-h-[32rem] lg:p-12">
            <div aria-hidden className="absolute -right-6 bottom-0 h-[92%] w-[62%] max-w-[22rem] text-gold"><ArchOutline /><ArchOutline className="inset-[8%] size-[84%] opacity-60" /><ArchOutline className="inset-[17%] size-[66%] opacity-35" /></div>
            <p className="display relative max-w-[14ch] text-title text-emerald">Someone near you already knows the way.</p>
          </div>
        ) : (
          <div key={department.id} className="animate-[fade-in_.4s]">
            <h2 className="display text-title text-emerald">{department.name}</h2>
            <p className="mt-2 text-lg text-muted">{faculty.name}{value.level && `, ${value.level} level`}</p>

            <section className="mt-8 rounded-[1.5rem] bg-emerald p-6 text-ivory sm:p-9">
              {people?.representatives.length ? (
                <>
                  <h3 className="display text-heading">People to meet</h3>
                  <ul className="mt-4 divide-y divide-ivory/15">{people.representatives.map((r) => <li key={r.name} className="flex items-center justify-between gap-4 py-4"><span><span className="block text-lg font-semibold">{r.name}</span><span className="text-ivory/75">{r.role}</span></span>{r.contactHref && <Button asChild size="sm" variant="gold"><a href={r.contactHref} target="_blank" rel="noopener">Message</a></Button>}</li>)}</ul>
                </>
              ) : (
                <>
                  <h3 className="display text-heading">Ask for an introduction</h3>
                  <p className="mt-3 max-w-[52ch] text-ivory/85">No representative or group has been approved for this department yet. Until then, MSSN EKSU can introduce you. This message is ready to send:</p>
                  <p className="mt-5 whitespace-pre-line border-l-2 border-gold pl-4">{message}</p>
                  <Button asChild variant="gold" className="mt-6"><a href={whatsappTo(message)} target="_blank" rel="noopener"><WhatsAppIcon />Open in WhatsApp</a></Button>
                </>
              )}
              {!!people?.links.length && <ul className="mt-6 flex flex-wrap gap-3">{people.links.map((l) => <li key={l.href}><Button asChild size="sm" variant="outline"><a href={l.href} target="_blank" rel="noopener">{l.label}</a></Button></li>)}</ul>}
            </section>

            <section className="mt-10">
              <h3 className="display text-heading">Where to meet people this week</h3>
              <ul className="mt-3 divide-y divide-line border-y border-line">{weeklyProgrammes.map((w) => <li key={w.id} className="flex flex-wrap items-baseline justify-between gap-x-6 py-4"><Link href={w.href} className="text-lg font-semibold hover:text-forest">{w.title}</Link><span className="text-muted">{w.day}s, {lowerFirst(w.time)}, {w.place}</span></li>)}</ul>
            </section>

            {resources.length > 0 && (
              <section className="mt-10">
                <h3 className="display text-heading">For {faculty.shortName}</h3>
                <ul className="mt-3 divide-y divide-line border-y border-line">{resources.map((r) => <li key={r.id} className="flex items-center justify-between gap-4 py-3.5"><a href={r.href} target="_blank" rel="noopener" className="group"><span className="font-semibold group-hover:text-forest">{r.title}</span><span className="block text-sm text-muted">{r.access}</span></a><SaveIcon item={{ id: `res-${r.id}`, kind: "resource", title: r.title, excerpt: r.summary, href: r.href }} /></li>)}</ul>
              </section>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="outline" disabled={mine} onClick={() => update({ faculty: faculty.id, department: department.id, level: value.level })}>{mine ? <><Check aria-hidden />On your page</> : "Keep this on my device"}</Button>
              <Button asChild variant="outline"><a href={faculty.website} target="_blank" rel="noopener">Faculty website<ArrowUpRight aria-hidden /></a></Button>
              <Button asChild variant="quiet" className="text-emerald"><Link href="/academic-support#ask">Ask for a tutorial</Link></Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
