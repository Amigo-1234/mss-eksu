"use client";
import { useState } from "react";
import type { Ayah } from "@/types/content";
import { memoryLaneTracks, recitation } from "@/data/lectures";
import { AudioPlayer } from "@/components/resources/audio-player";
import { cn } from "@/lib/utils";

export function MemoryLane({ verses }: { verses: Ayah[] }) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div>
      <AudioPlayer tracks={memoryLaneTracks} title="Listen to the passage" subtitle={recitation.reciter} onTrackChange={setActive} />
      <ol className="mt-4">
        {verses.map((v, i) => (
          <li key={v.n} className={cn("border-b border-burgundy/15 py-7 transition-colors duration-500", active === i && "bg-champagne/25")}>
            <p lang="ar" dir="rtl" className="arabic text-right text-[clamp(1.6rem,1.3rem+1.3vw,2.25rem)] text-burgundy">{v.ar}</p>
            <p className="mt-3 max-w-[64ch] leading-relaxed text-ink/85"><span className="mr-2 font-semibold tabular-nums text-wine">{v.n}</span>{v.en}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
