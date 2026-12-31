"use client";
import Image from "next/image";
import { useState } from "react";
import type { GalleryPhoto } from "@/types/content";
import { cn } from "@/lib/utils";
import { GalleryLightbox } from "./gallery-lightbox";

/** Varied crops keep a set of same-shaped photographs from reading as a grid. */
const crops = ["aspect-[4/3]", "aspect-[4/5]", "aspect-[16/10]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]", "aspect-[16/9]"];
export function GalleryMasonry({ photos }: { photos: GalleryPhoto[] }) {
  const albums = ["All", ...new Set(photos.map((p) => p.album))];
  const [album, setAlbum] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const shown = album === "All" ? photos : photos.filter((p) => p.album === album);
  return (
    <>
      <div role="group" aria-label="Album" className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 md:mx-0 md:px-0">
        {albums.map((a) => <button key={a} type="button" aria-pressed={a === album} onClick={() => setAlbum(a)} className={cn("min-h-12 min-w-11 shrink-0 border-b-2 transition-colors", a === album ? "border-gold font-semibold text-gold-light" : "border-transparent text-ivory/75 hover:text-ivory")}>{a}</button>)}
      </div>
      <ul key={album} className="mt-8 animate-[fade-in_.5s] columns-1 gap-3 xs:columns-2 lg:columns-3">
        {shown.map((p, i) => (
          <li key={p.id} className="mb-3 break-inside-avoid">
            <button type="button" onClick={() => setIndex(i)} className={cn("group relative block w-full overflow-hidden bg-white/5", crops[i % crops.length])}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 33vw, (min-width:400px) 50vw, 100vw" loading={i < 3 ? "eager" : "lazy"} className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.035]" />
              <span className="sr-only">Open photo</span>
            </button>
          </li>
        ))}
      </ul>
      <GalleryLightbox photos={shown} index={index} onIndexChange={setIndex} />
    </>
  );
}
