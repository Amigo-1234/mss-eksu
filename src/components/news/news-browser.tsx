"use client";
import { useState } from "react";
import type { NewsCategory } from "@/types/content";
import { matches } from "@/lib/match";
import { cn, plural } from "@/lib/utils";
import { SearchField } from "@/components/ui/fields";

interface Item { slug: string; category: NewsCategory; text: string; node: React.ReactNode }
/** Rows are rendered on the server. This decides which of them to show. */
export function NewsBrowser({ categories, lead, items }: { categories: NewsCategory[]; lead: Item & { row: React.ReactNode }; items: Item[] }) {
  const [category, setCategory] = useState<NewsCategory | "All">("All");
  const [query, setQuery] = useState("");
  const match = (i: Item) => (category === "All" || i.category === category) && matches(query, i.text);
  const showLead = !query && match(lead);
  const rows = [...(!showLead && match(lead) ? [{ slug: lead.slug, node: lead.row }] : []), ...items.filter(match)];
  const count = rows.length + Number(showLead);
  return (
    <>
      <div className="mt-8 flex flex-col-reverse gap-x-12 gap-y-4 border-b border-line md:flex-row md:items-end md:justify-between">
        <div role="group" aria-label="Category" className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 md:mx-0 md:px-0">
          {(["All", ...categories] as const).map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)} className={cn("-mb-px min-h-12 min-w-11 shrink-0 border-b-2 transition-colors", category === c ? "border-gold font-semibold text-emerald" : "border-transparent text-muted hover:text-ink")}>{c}</button>)}
        </div>
        <SearchField label="Search articles" className="md:mb-3 md:w-72" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <h2 className="sr-only">{category === "All" ? "All stories" : category}</h2>
      <p role="status" className={query ? "mt-6 text-muted" : "sr-only"}>{count ? plural(count, "story", "stories") : `Nothing found for “${query}”.`}</p>
      <div key={category} className={cn("mt-10 grid animate-[fade-in_.45s] gap-x-14 gap-y-10", showLead && "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]", query && "mt-4")}>
        {showLead && lead.node}
        <div className="self-start border-b border-line">{rows.map((i) => <div key={i.slug}>{i.node}</div>)}</div>
      </div>
    </>
  );
}
