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
            <ul className="mt-10 grid border-b border-line sm:grid-cols-2 sm:gap-x-12">
              {services.map((s) => (
                <li key={s.title} className="border-t border-line">
                  <Link href={s.href} className="group flex h-full items-start justify-between gap-5 py-5">
                    <span><span className="block text-lg font-semibold transition-colors group-hover:text-forest">{s.title}</span><span className="mt-0.5 block text-muted">{s.benefit}</span></span>
                    <ArrowUpRight aria-hidden className="mt-1 size-5 shrink-0 text-gold transition-transform duration-400 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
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
