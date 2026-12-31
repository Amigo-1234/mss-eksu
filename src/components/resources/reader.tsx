"use client";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { AudioTrack } from "@/types/content";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { copyText } from "@/components/shared/copy-button";
import { cn } from "@/lib/utils";
import { AudioPlayer } from "./audio-player";
import type { LastRead } from "./continue-reading";

export const ARABIC_SIZES = [1.6, 1.9, 2.25, 2.7, 3.2];
export function useReaderSettings() {
  const [size, setSize] = useLocalStorage("arabic-size", 2);
  const [translation, setTranslation] = useLocalStorage("show-translation", true);
  return { size: Math.min(size, ARABIC_SIZES.length - 1), setSize, translation, setTranslation };
}
export function ReaderControls({ className }: { className?: string }) {
  const { size, setSize, translation, setTranslation } = useReaderSettings();
  const btn = "grid size-11 place-items-center rounded-full border border-current/25 disabled:opacity-35";
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <button type="button" className={btn} disabled={size === 0} onClick={() => setSize(size - 1)} aria-label="Smaller Arabic text"><Minus aria-hidden className="size-4" /></button>
      <span aria-hidden lang="ar" className="arabic w-8 text-center text-2xl !leading-[1.6]">ع</span>
      <button type="button" className={btn} disabled={size === ARABIC_SIZES.length - 1} onClick={() => setSize(size + 1)} aria-label="Larger Arabic text"><Plus aria-hidden className="size-4" /></button>
      <button type="button" aria-pressed={translation} onClick={() => setTranslation(!translation)} className="ml-2 min-h-11 px-2 text-sm font-semibold underline decoration-current/30 underline-offset-4">{translation ? "Hide translation" : "Show translation"}</button>
    </div>
  );
}

/**
 * Wraps server-rendered verses. One listener serves every verse, so a long
 * surah costs no more JavaScript than a short one.
 */
export function SurahReader({ surah, name, tracks, children }: { surah: number; name: string; tracks: AudioTrack[]; children: React.ReactNode }) {
  const { size, translation } = useReaderSettings();
  const { bookmarks, toggle } = useBookmarks();
  const [, setLast] = useLocalStorage<LastRead | null>("last-read", null);
  const [playing, setPlaying] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const saved = bookmarks.filter((b) => b.id.startsWith(`ayah-${surah}:`)).map((b) => `[data-ayah="${b.id.split(":")[1]}"] [data-action=save] svg{fill:currentColor}`);

  const say = (t: string) => { setMessage(t); setTimeout(() => setMessage(""), 2200); };
  return (
    <>
      <div className="sticky top-0 z-30 border-b border-line bg-ivory">
        <div className="mx-auto flex max-w-[52rem] flex-wrap items-center justify-between gap-x-4 px-5"><p className="hidden py-3 font-semibold sm:block">{name}</p><ReaderControls className="py-2" /></div>
      </div>
      <div className="mx-auto max-w-[52rem] px-5">
        <AudioPlayer tracks={tracks} title={`Surah ${name}`} subtitle="Mishary Rashid Alafasy" onTrackChange={setPlaying} />
        <style>{saved.join("")}{playing !== null ? `[data-ayah="${playing + 1}"]{background:var(--color-sage)}` : ""}</style>
        <div
          style={{ "--arabic-size": `${ARABIC_SIZES[size]}rem` } as React.CSSProperties}
          className={cn(!translation && "[&_[data-translation]]:hidden")}
          onClick={async (e) => {
            const button = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-action]");
            const row = button?.closest<HTMLElement>("[data-ayah]");
            if (!button || !row) return;
            const n = Number(row.dataset.ayah);
            const arabic = row.querySelector("[data-arabic]")?.textContent ?? "";
            const english = row.querySelector("[data-translation]")?.textContent ?? "";
            setLast({ surah, name, ayah: n });
            if (button.dataset.action === "copy") say((await copyText(`${arabic}\n\n${english}\nQur'an ${surah}:${n}`)) ? `Verse ${n} copied` : "Copy failed");
            if (button.dataset.action === "save") {
              const id = `ayah-${surah}:${n}`;
              say(bookmarks.some((b) => b.id === id) ? "Bookmark removed" : `Verse ${n} saved`);
              toggle({ id, title: `${name} ${surah}:${n}`, excerpt: english, arabic, href: `/resources/quran/${surah}#ayah-${n}` });
            }
          }}
        >
          {children}
        </div>
      </div>
      <p role="status" className={cn("fixed bottom-[calc(var(--dock)+1.25rem)] left-1/2 z-50 -translate-x-1/2 rounded-[3px] bg-ink px-5 py-3 text-sm font-semibold text-white transition-opacity duration-300", message ? "opacity-100" : "pointer-events-none opacity-0")}>{message}</p>
    </>
  );
}
