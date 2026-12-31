import type { Metadata } from "next";
import { basmalah, surahs } from "@/lib/content";
import { SurahIndex } from "@/components/resources/surah-index";

export const metadata: Metadata = { title: "The Qur'an", description: "Read all 114 surahs with English translation and recitation." };
export default function QuranPage() {
  return (
    <section className="bg-ivory">
      <div className="shell pb-24 pt-10 md:pt-16">
        <p lang="ar" dir="rtl" className="arabic text-center text-[clamp(1.7rem,1.2rem+2vw,2.8rem)] text-gold-ink">{basmalah}</p>
        <h1 className="display mt-8 text-title text-emerald md:mt-12">The Qur&apos;an</h1>
        <div className="mt-8"><SurahIndex surahs={surahs} /></div>
        <p className="mt-10 max-w-[64ch] text-sm text-muted">Arabic: Tanzil Uthmani text. English: M. M. Pickthall, 1930. Recitation: Mishary Rashid Alafasy, streamed from the Islamic Network. A translation conveys meaning; it does not replace the Arabic.</p>
      </div>
    </section>
  );
}
