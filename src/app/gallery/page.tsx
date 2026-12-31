import type { Metadata } from "next";
import Link from "next/link";
import { galleryPhotos } from "@/data/images";
import { GalleryMasonry } from "@/components/gallery/gallery-masonry";
import { ConfirmNote } from "@/components/shared/confirm-note";
export const metadata: Metadata = { title: "Gallery", description: "Photographs of worship and campus life." };
export default function GalleryPage() {
  return (
    <section className="bg-ink text-ivory">
      <div className="shell pb-24 pt-12 md:pb-32 md:pt-20">
        <h1 className="display text-title">Gallery</h1>
        <p className="mb-8 mt-5 max-w-[56ch] text-lg text-ivory/75">Makkah, Madinah and Muscat, and the EKSU campus. MSSN EKSU&apos;s own lectures, sisters&apos; programmes and orientation belong here. <Link href="/contact?topic=media" className="link-line font-semibold text-gold-light">Send us your photographs</Link>.</p>
        <GalleryMasonry photos={galleryPhotos} />
        <ConfirmNote className="mt-10">The mosque photographs are openly licensed stand-ins. Replace them with the Society&apos;s own, with consent from the people pictured.</ConfirmNote>
      </div>
    </section>
  );
}
