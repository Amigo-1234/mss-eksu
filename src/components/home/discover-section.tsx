import Link from "next/link";
import { commitments, vision } from "@/data/organisation";
import { photos } from "@/data/images";
import { Photo, PhotoCredit } from "@/components/shared/photo";
import { Button } from "@/components/ui/button";

export function DiscoverSection() {
  return (
    <section aria-labelledby="discover-title" className="bg-white">
      <div className="unveil">
        <Photo photo={photos.banner} sizes="100vw" fill showCaption={false} imageClassName="h-[clamp(12rem,34vw,31rem)] [&_img]:object-[50%_66%] max-md:[&_img]:origin-[50%_85%] max-md:[&_img]:scale-[1.5]" />
      </div>
      <p className="shell mt-3 text-[0.8125rem] text-muted">{photos.banner.caption} <PhotoCredit photo={photos.banner} /></p>
      <div className="shell section pt-8 md:pt-12 lg:pt-16">
        <div className="grid gap-x-20 gap-y-8 md:gap-y-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="discover-title" className="display text-title text-emerald">Side by side.</h2>
            <p className="mt-4 max-w-[44ch] leading-relaxed md:text-lg text-muted">
              In prayer we stand in one row. The same is true of the rest of student life: the lecture hall, the library, the hostel. Our vision is {vision.charAt(0).toLowerCase() + vision.slice(1)}
            </p>
            <Button asChild variant="quiet" className="mt-3 text-emerald md:mt-6"><Link href="/about">Read our story</Link></Button>
          </div>
          <dl className="border-b border-line">
            {commitments.map((c) => (
              <div key={c.id} className="reveal group grid gap-x-8 gap-y-2 border-t border-line py-3 max-sm:grid-cols-[9.5rem_minmax(0,1fr)] max-sm:items-center sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-baseline sm:py-8">
                <dt className="display text-[1.75rem] sm:text-[clamp(2.4rem,1.7rem+2.6vw,4.1rem)] leading-none text-ink transition-[color,translate] duration-500 ease-out-soft group-hover:translate-x-2 group-hover:text-forest">{c.word}</dt>
                <dd><span className="text-[0.95rem] font-semibold sm:text-base">{c.title}</span><span className="mt-1 hidden text-muted sm:block">{c.body}</span></dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
