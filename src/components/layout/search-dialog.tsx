"use client";
import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { CornerDownLeft, Search, X } from "lucide-react";
import { Dialog as D } from "radix-ui";
import type { SearchEntry } from "@/types/content";
import { fold, score } from "@/lib/match";
import { cn } from "@/lib/utils";

const OPEN = "mssn:search";
export const openSearch = () => window.dispatchEvent(new Event(OPEN));

type Indexed = SearchEntry & { t: string; r: string };
let loaded: Promise<Indexed[]> | null = null;
const load = () =>
  (loaded ??= fetch("/search-index.json")
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error("search index"))))
    .then((all: SearchEntry[]) => all.map((e) => ({ ...e, t: fold(e.title), r: fold(`${e.detail} ${e.words ?? ""}`) })))
    .catch((e) => { loaded = null; throw e; }));

const START = ["/freshers", "/prayer-times", "/prayer-locations", "/community", "/events", "/academic-support", "/resources/quran"];

export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState<Indexed[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    const show = () => {
      setOpen(true);
      setFailed(false);
      load().then(setIndex, () => setFailed(true));
    };
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement).closest?.("input, textarea, select, [contenteditable]");
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        show();
      }
    };
    window.addEventListener(OPEN, show);
    window.addEventListener("keydown", key);
    return () => { window.removeEventListener(OPEN, show); window.removeEventListener("keydown", key); };
  }, []);

  const results = useMemo(() => {
    if (!index) return [];
    const q = fold(query);
    if (!q) return START.flatMap((h) => index.find((e) => e.href === h) ?? []);
    const words = q.split(" ");
    return index.map((e) => ({ e, s: score(words, e.t, e.r) })).filter((x) => x.s).sort((a, b) => b.s - a.s || a.e.title.length - b.e.title.length).slice(0, 24).map((x) => x.e);
  }, [index, query]);

  const go = (e?: SearchEntry) => {
    if (!e) return;
    setOpen(false);
    setQuery("");
    setActive(0);
    router.push(e.href);
  };
  const move = (n: number) => {
    const next = (active + n + results.length) % results.length;
    setActive(next);
    list.current?.children[next]?.scrollIntoView({ block: "nearest" });
  };

  return (
    <D.Root open={open} onOpenChange={setOpen}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-[70] bg-emerald-dark/60 data-[state=open]:animate-[fade-in_.2s]" />
        <D.Content aria-describedby={undefined} className="fixed inset-x-0 top-0 z-[71] flex h-dvh flex-col bg-ivory outline-none data-[state=open]:animate-[panel-in_.3s_var(--ease-out-soft)] sm:inset-x-6 sm:top-[8vh] sm:mx-auto sm:h-auto sm:max-h-[78vh] sm:max-w-2xl sm:rounded-2xl sm:shadow-lift">
          <D.Title className="sr-only">Search the website</D.Title>
          <div className="flex shrink-0 items-center gap-3 border-b border-line px-5">
            <Search aria-hidden className="size-5 shrink-0 text-forest" />
            <input
              autoFocus type="search" value={query} placeholder="Search programmes, services, surahs"
              role="combobox" aria-label="Search the website" aria-expanded={results.length > 0} aria-controls={`${id}-list`} aria-activedescendant={results.length ? `${id}-${active}` : undefined} aria-autocomplete="list" autoComplete="off" enterKeyHint="go"
              onChange={(e) => { setQuery(e.target.value); setActive(0); }}
              onKeyDown={(e) => {
                if (!results.length) return;
                if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
                if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
                if (e.key === "Enter") { e.preventDefault(); go(results[active]); }
              }}
              className="min-h-16 w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:hidden"
            />
            <D.Close aria-label="Close search" className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full hover:bg-sage"><X aria-hidden className="size-5" /></D.Close>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
            {!query && results.length > 0 && <p className="px-3 pb-1 text-sm font-semibold text-muted">Often needed</p>}
            <div ref={list} id={`${id}-list`} role="listbox" aria-label="Results">
              {results.map((e, i) => (
                <div
                  key={`${e.href}-${e.title}`} id={`${id}-${i}`} role="option" aria-selected={i === active} onClick={() => go(e)} onPointerMove={() => setActive(i)}
                  className={cn("flex min-h-14 cursor-pointer items-center gap-4 rounded-xl px-3 py-2", i === active && "bg-sage")}
                >
                  <span className="min-w-0 flex-1"><span className="block truncate font-semibold">{e.title}</span><span className="block truncate text-sm text-muted">{e.detail}</span></span>
                  <span className="shrink-0 text-xs text-muted">{e.kind}</span>
                  <CornerDownLeft aria-hidden className={cn("hidden size-4 shrink-0 text-forest sm:block", i !== active && "invisible")} />
                </div>
              ))}
            </div>
            <p role="status" className={results.length ? "sr-only" : "px-3 py-8 text-muted"}>
              {failed ? "Search could not load. Check your connection, then close and open it again." : !index ? "Getting the list ready" : results.length ? `${results.length} results` : `Nothing found for “${query}”. Try one word, such as “mosque” or “GPA”.`}
            </p>
          </div>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}
