import Link from "next/link";
import { galleryPhotos } from "@/data/images";
import { GalleryMosaic } from "@/components/gallery/gallery-mosaic";

const pick = ["kaaba", "muscat-arcade", "quba-mosque", "gate", "nabawi-dusk", "kiswah"];
export function GallerySection() {
  const photos = pick.map((id) => galleryPhotos.find((p) => p.id === id)!);
  return (
    <section aria-labelledby="gallery-title" className="bg-ink text-ivory">
      <div className="shell section">
        <div className="mb-6 grid md:mb-10 items-end gap-x-16 gap-y-2 md:grid-cols-[1fr_auto]">
          <div>
            <h2 id="gallery-title" className="display text-title">Houses of worship</h2>
            <p className="mt-2 max-w-[52ch] text-ivory/75">Makkah, Madinah and Muscat, and our own campus in Ado-Ekiti.</p>
          </div>
          <Link href="/gallery" className="link-line justify-self-start py-1 font-semibold text-gold-light">Open the gallery</Link>
        </div>
        <GalleryMosaic photos={photos} />
      </div>
    </section>
  );
}
