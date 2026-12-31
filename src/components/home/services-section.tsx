import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { services } from "@/data/services";
import { campus } from "@/data/images";
import { ArchMask, ArchOutline } from "@/components/ornament/arch";
import { PhotoCredit } from "@/components/shared/photo";

export function ServicesSection() {
  return (
    <section aria-labelledby="services-title" className="bg-white">
      <div className="shell section">
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="hidden lg:block">
            <div className="relative mt-3 text-gold">
              <ArchMask className="relative aspect-[4/5.4]"><Image src={campus.library.src} alt={campus.library.alt} fill sizes="30vw" className="object-cover object-[62%_50%]" /></ArchMask>
              <ArchOutline className="-inset-3 size-[calc(100%+1.5rem)]" />
            </div>
            <p className="mt-7 text-[0.8125rem] text-muted">{campus.library.caption} <PhotoCredit photo={campus.library} /></p>
          </div>
          <div>
            <h2 id="services-title" className="display max-w-[14ch] text-title">Help for the life you live on campus</h2>
            <ul className="mt-6 grid grid-cols-2 gap-x-5 border-b border-line sm:gap-x-12 md:mt-10">
              {services.map((s) => (
                <li key={s.title} className="border-t border-line">
                  <Link href={s.href} className="group flex h-full items-start justify-between gap-2 py-3.5 max-sm:items-center sm:gap-5 sm:py-5">
                    <span><span className="block font-semibold leading-snug sm:text-lg transition-colors group-hover:text-forest">{s.title}</span><span className="mt-0.5 hidden text-muted sm:block">{s.benefit}</span></span>
                    <ArrowUpRight aria-hidden className="size-4 sm:mt-1 sm:size-5 shrink-0 text-gold transition-transform duration-400 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
