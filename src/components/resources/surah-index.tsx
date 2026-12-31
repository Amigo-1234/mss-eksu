"use client";
import Link from "next/link";
import { useDeferredValue, useState } from "react";
import { Search } from "lucide-react";
import type { SurahMeta } from "@/types/content";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
export function SurahIndex({ surahs }: { surahs: SurahMeta[] }) {
  const [q, setQ] = useState("");
  const query = norm(useDeferredValue(q));
  const list = query ? surahs.filter((s) => norm(s.name).includes(query) || norm(s.meaning).includes(query) || String(s.number) === query) : surahs;
  return (
    <>
      <label className="relative block max-w-xl"><span className="sr-only">Find a surah by name, meaning or number</span>
        <Search aria-hidden className="absolute left-0 top-1/2 size-5 -translate-y-1/2 text-muted" />
        <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Name, meaning or number" className="min-h-14 w-full border-b-2 border-emerald bg-transparent pl-9 text-lg outline-none placeholder:text-muted focus:border-gold" />
      </label>
      <p aria-live="polite" className="mt-3 text-sm text-muted">{list.length === surahs.length ? "114 surahs" : `${list.length} found`}</p>
      <ol className="mt-6 grid grid-cols-1 border-b border-line sm:grid-cols-2 sm:gap-x-12 xl:grid-cols-3">
        {list.map((s) => (
          <li key={s.number} className="border-t border-line [contain-intrinsic-size:auto_84px] [content-visibility:auto]">
            <Link href={`/resources/quran/${s.number}`} prefetch={false} className="group flex min-h-[5.25rem] items-center gap-5 py-3">
              <span className="w-8 shrink-0 text-sm tabular-nums text-gold-ink">{s.number}</span>
              <span className="min-w-0 flex-1"><span className="block font-semibold transition-colors group-hover:text-forest">{s.name}</span><span className="block truncate text-sm text-muted">{s.meaning}, {s.count} verses</span></span>
              <span lang="ar" dir="rtl" className="arabic text-[1.65rem] !leading-[1.8] text-emerald">{s.arabicName}</span>
            </Link>
          </li>
        ))}
      </ol>
      {!list.length && <p className="mt-6">No surah matches “{q}”. Try a number from 1 to 114.</p>}
    </>
  );
}
