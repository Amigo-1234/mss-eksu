"use client";
import Image from "next/image";
import { useState } from "react";
import type { GalleryPhoto } from "@/types/content";
import { GalleryLightbox } from "./gallery-lightbox";

const layout = [
  "col-span-2 sm:row-span-2 lg:col-span-6 lg:row-span-2",
  "max-sm:col-span-1 lg:col-span-3 lg:row-span-2",
  "lg:col-span-3",
  "max-sm:hidden lg:col-span-3",
  "hidden lg:block lg:col-span-8",
  "hidden lg:block lg:col-span-4",
];
/** Fixed composition for the homepage; the full archive uses GalleryMasonry. */
export function GalleryMosaic({ photos }: { photos: GalleryPhoto[] }) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <ul className="grid grid-cols-2 max-sm:[&>:first-child]:h-[13rem] max-sm:[&>:not(:first-child)]:h-[8.5rem] gap-2 sm:auto-rows-[15rem] lg:auto-rows-[17rem] lg:grid-cols-12 lg:gap-3">
        {photos.slice(0, layout.length).map((p, i) => (
          <li key={p.id} className={layout[i]}>
            <button type="button" onClick={() => setIndex(i)} className="group relative block size-full overflow-hidden">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out-soft group-hover:scale-[1.035]" />
              <span className="sr-only">Open photo</span>
            </button>
          </li>
        ))}
      </ul>
      <GalleryLightbox photos={photos} index={index} onIndexChange={setIndex} />
    </>
  );
}
