"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Opportunity } from "@/types/content";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useMinute } from "@/hooks/use-now";
import { addDays, dayToDate, formatDate, lagosDay } from "@/lib/dates";
import { matches } from "@/lib/match";
import { cn, plural } from "@/lib/utils";
import { SaveIcon } from "@/components/resources/save-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";
import { Button } from "@/components/ui/button";
import { Chip, ChipRow, SearchField } from "@/components/ui/fields";

export function OpportunityExplorer({ items, renderedAt }: { items: Opportunity[]; renderedAt: string }) {
  const today = lagosDay(useMinute() ?? new Date(renderedAt));
  const { bookmarks } = useBookmarks();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All");
  const [saved, setSaved] = useState(false);
  const shown = items
    .map((o) => ({ o, expired: !!o.closesOn && o.closesOn < today, soon: !!o.closesOn && o.closesOn >= today && o.closesOn <= addDays(today, 14) }))
    .filter(({ o }) => (type === "All" || o.type === type) && (!saved || bookmarks.some((b) => b.id === `opp-${o.id}`)) && matches(query, o.title, o.provider, o.summary, o.type, o.eligibility))
    .sort((a, b) => Number(a.expired) - Number(b.expired) || (a.o.closesOn ?? "9999").localeCompare(b.o.closesOn ?? "9999"));
  return (
    <div>
      <SearchField label="Search opportunities" value={query} onChange={(e) => setQuery(e.target.value)} />
      <ChipRow label="Type" className="mt-4">{["All", ...new Set(items.map((i) => i.type))].map((t) => <Chip key={t} on={type === t} onClick={() => setType(t)}>{t}</Chip>)}<Chip on={saved} onClick={() => setSaved(!saved)}>Saved</Chip></ChipRow>
      <p role="status" className="mt-5 text-sm text-muted">{plural(shown.length, "opportunity", "opportunities")}</p>
      <ul className="mt-3 border-b border-line">
        {shown.map(({ o, expired, soon }) => (
          <li key={o.id} id={o.id} className={cn("grid scroll-mt-28 gap-x-12 gap-y-5 border-t border-line py-9 target:bg-sage/60 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]", expired && "text-muted")}>
            <div>
              <p className="text-sm font-semibold text-laterite">{o.type}{expired && <span className="ml-2 rounded-full bg-stone px-2.5 py-0.5 text-ink">Closed</span>}{soon && <span className="ml-2 rounded-full bg-laterite px-2.5 py-0.5 text-white">Closing soon</span>}</p>
              <h2 className="display mt-1 text-heading">{o.title}</h2><p className="mt-1 font-semibold">{o.provider}</p>
              <p className="mt-3 max-w-[56ch] text-muted">{o.summary}</p>
              <div className="mt-5 flex flex-wrap items-center gap-2.5">
                {!expired && <Button asChild size="sm">{o.href.startsWith("/") ? <Link href={o.href}>{o.linkLabel}</Link> : <a href={o.href} target="_blank" rel="noopener">{o.linkLabel}<ArrowUpRight aria-hidden /></a>}</Button>}
                <WhatsAppShare size="sm" variant="outline" label="Share" text={`${o.title}, from ${o.provider}`} path={`/opportunities#${o.id}`} />
                <SaveIcon item={{ id: `opp-${o.id}`, kind: "opportunity", title: o.title, excerpt: o.summary, href: `/opportunities#${o.id}` }} />
              </div>
            </div>
            <dl className="space-y-4 lg:border-l lg:border-line lg:pl-10">
              <div><dt className="text-sm text-muted">Closing date</dt><dd className="font-semibold">{o.closesOn ? formatDate(dayToDate(o.closesOn)) : "Not stated"}</dd>{o.dateNote && <dd className="text-sm">{o.dateNote}</dd>}</div>
              <div><dt className="text-sm text-muted">Who can apply</dt><dd>{o.eligibility}</dd></div>
              {o.requirements && <div><dt className="text-sm text-muted">Good to know</dt>{o.requirements.map((r) => <dd key={r}>{r}</dd>)}</div>}
              <div><dt className="text-sm text-muted">Link checked</dt><dd className="text-sm">{formatDate(dayToDate(o.lastChecked))}, {o.source}</dd></div>
            </dl>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="py-10 text-lg text-muted">{saved ? "You have not saved an opportunity yet." : "Nothing matches that. Try one word, or choose All."}</p>}
    </div>
  );
}
