"use client";
import { useRef, useState } from "react";
import type { Milestone } from "@/types/content";
import { cn } from "@/lib/utils";

/** Tabs pattern: arrow keys move between milestones; on phones it is a plain list. */
export function HistoryTimeline({ items }: { items: Milestone[] }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const m = items[active];
  return (
    <div className="mt-12">
      <ol className="border-l border-gold/60 md:hidden">
        {items.map((x) => (
          <li key={x.date} className="relative pb-9 pl-7 last:pb-0">
            <span aria-hidden className="absolute -left-[5px] top-2 size-2.5 rotate-45 bg-gold" />
            <p className="display text-2xl text-emerald">{x.date}</p><h3 className="mt-1 font-semibold">{x.title}</h3><p className="mt-1 text-muted">{x.body}</p>
          </li>
        ))}
      </ol>
      <div className="hidden md:block">
        <div role="tablist" aria-label="Milestones in the history of MSSN" className="relative grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0,1fr))` }}
          onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(active + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(active - 1); } }}>
          <span aria-hidden className="absolute inset-x-0 bottom-[7px] h-px bg-line" />
          <span aria-hidden className="absolute bottom-[7px] left-0 h-px bg-gold transition-[width] duration-700 ease-out-soft" style={{ width: `${(active / items.length) * 100}%` }} />
          {items.map((x, i) => (
            <button key={x.date} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`ms-${i}`} aria-selected={i === active} aria-controls="ms-panel" tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}
              className={cn("relative pb-8 pr-4 text-left transition-colors", i === active ? "text-emerald" : "text-ink/65 hover:text-ink")}>
              <span className="display block text-[clamp(1.3rem,2vw,1.75rem)] leading-tight">{x.date}</span>
              <span aria-hidden className={cn("absolute bottom-[2px] left-0 size-[11px] rotate-45 border border-gold transition-colors duration-500", i <= active ? "bg-gold" : "bg-white")} />
            </button>
          ))}
        </div>
        <div id="ms-panel" role="tabpanel" aria-labelledby={`ms-${active}`} key={active} className="mt-9 min-h-36 animate-[rise_.55s_var(--ease-out-soft)]">
          <h3 className="display text-heading">{m.title}</h3><p className="mt-3 max-w-[60ch] text-lg text-muted">{m.body}</p>
        </div>
      </div>
    </div>
  );
}
