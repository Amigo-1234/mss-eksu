"use client";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Dialog as D } from "radix-ui";
import type { GalleryPhoto } from "@/types/content";
import { PhotoCredit } from "@/components/shared/photo";

/** Swipe on touch, arrow keys on a keyboard, Escape to close, focus kept inside. */
export function GalleryLightbox({ photos, index, onIndexChange }: { photos: GalleryPhoto[]; index: number | null; onIndexChange: (i: number | null) => void }) {
  /** The thumbnail that opened the viewer, so focus can go back to it. */
  const opener = useRef<HTMLElement | null>(null);
  return (
    <D.Root open={index !== null} onOpenChange={(o) => !o && onIndexChange(null)}>
      <D.Portal>
        <D.Overlay className="fixed inset-0 z-[80] bg-[#0b1512]/95 data-[state=closed]:animate-[fade-out_.2s_forwards] data-[state=open]:animate-[fade-in_.3s]" />
        <D.Content aria-describedby={undefined} onOpenAutoFocus={() => { opener.current = document.activeElement as HTMLElement | null; }} onCloseAutoFocus={(e) => { e.preventDefault(); opener.current?.focus(); }} className="fixed inset-0 z-[80] flex h-dvh flex-col text-ivory outline-none data-[state=closed]:animate-[fade-out_.2s_forwards] data-[state=open]:animate-[fade-in_.35s]">
          <D.Title className="sr-only">Photo viewer</D.Title>
          {index !== null && <Slides photos={photos} start={index} />}
          <D.Close aria-label="Close photo viewer" className="absolute right-2 top-[max(0.5rem,env(safe-area-inset-top))] grid size-12 place-items-center rounded-full bg-black/40 hover:bg-black/70 md:right-5"><X aria-hidden /></D.Close>
        </D.Content>
      </D.Portal>
    </D.Root>
  );
}

function Slides({ photos, start }: { photos: GalleryPhoto[]; start: number }) {
  const [ref, api] = useEmblaCarousel({ startIndex: start, loop: true });
  const [active, setActive] = useState(start);
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  useEffect(() => {
    if (!api) return;
    const onSelect = () => setActive(api.selectedScrollSnap());
    api.on("select", onSelect);
    return () => void api.off("select", onSelect);
  }, [api]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prev, next]);
  const photo = photos[active];
  const near = (i: number) => { const d = Math.abs(i - active); return Math.min(d, photos.length - d) <= 1; };
  return (
    <>
      <div ref={ref} className="min-h-0 flex-1 overflow-hidden pt-16 md:px-20">
        <div className="flex h-full touch-pan-y">
          {photos.map((p, i) => (
            <div key={p.id} aria-hidden={i !== active} className="relative h-full min-w-0 flex-[0_0_100%] px-2">
              {near(i) && <Image src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain" />}
            </div>
          ))}
        </div>
      </div>
      <div className="shell flex items-center justify-between gap-6 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4">
        <p aria-live="polite" className="text-sm"><span className="block font-medium">{photo.caption}</span><PhotoCredit photo={photo} className="text-ivory/70" /></p>
        <div className="flex shrink-0 items-center gap-1">
          <span className="mr-2 text-sm tabular-nums text-ivory/70">{active + 1} / {photos.length}</span>
          <button type="button" onClick={prev} aria-label="Previous photo" className="grid size-12 place-items-center rounded-full border border-ivory/25 hover:bg-ivory/10"><ChevronLeft aria-hidden /></button>
          <button type="button" onClick={next} aria-label="Next photo" className="grid size-12 place-items-center rounded-full border border-ivory/25 hover:bg-ivory/10"><ChevronRight aria-hidden /></button>
        </div>
      </div>
    </>
  );
}
