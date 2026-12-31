import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Bookmark, Copy } from "lucide-react";
import { ayahAudio } from "@/data/lectures";
import { basmalah, getSurah, surahs } from "@/lib/content";
import { SurahReader } from "@/components/resources/reader";

export const generateStaticParams = () => surahs.map((s) => ({ surah: String(s.number) }));
const find = (raw: string) => surahs.find((s) => String(s.number) === raw);

export async function generateMetadata({ params }: PageProps<"/resources/quran/[surah]">): Promise<Metadata> {
  const s = find((await params).surah);
  return s ? { title: `Surah ${s.name}`, description: `Read Surah ${s.name} (${s.meaning}), ${s.count} verses, with translation and recitation.` } : { title: "Surah not found" };
}

export default async function SurahPage({ params }: PageProps<"/resources/quran/[surah]">) {
  const meta = find((await params).surah);
  if (!meta) notFound();
  const surah = await getSurah(meta.number);
  const [prev, next] = [surahs[meta.number - 2], surahs[meta.number]];
  const action = "grid size-11 place-items-center rounded-full text-muted transition-colors hover:bg-sage hover:text-emerald";
  return (
    <article className="bg-ivory pb-20">
      <header className="mx-auto max-w-[52rem] px-5 pb-10 pt-8 text-center">
        <Link href="/resources/quran" className="inline-flex min-h-11 items-center gap-2 font-semibold text-emerald"><ArrowLeft aria-hidden className="size-4" />All surahs</Link>
        <p lang="ar" dir="rtl" className="arabic mt-4 text-[clamp(3.2rem,2.4rem+4vw,5.5rem)] !leading-[1.7] text-emerald">{surah.arabicName}</p>
        <h1 className="display text-title">{surah.name}</h1>
        <p className="mt-2 text-muted">{surah.meaning}. {surah.revelation}, {meta.count} verses.</p>
      </header>
      <SurahReader surah={surah.number} name={surah.name} tracks={surah.ayahs.map((a, i) => ({ title: `Verse ${a.n}`, src: ayahAudio(surah.firstAyah + i) }))}>
        {surah.number !== 1 && surah.number !== 9 && <p lang="ar" dir="rtl" className="arabic pt-10 text-center text-[2rem] text-gold-ink">{basmalah}</p>}
        <ol>
          {surah.ayahs.map((a) => (
            <li key={a.n} id={`ayah-${a.n}`} data-ayah={a.n} className="scroll-mt-24 border-b border-line py-8 transition-colors duration-500 target:bg-sage [contain-intrinsic-size:auto_260px] [content-visibility:auto]">
              <p lang="ar" dir="rtl" data-arabic className="arabic text-right text-emerald" style={{ fontSize: "var(--arabic-size)" }}>{a.ar}</p>
              <p data-translation className="mt-4 max-w-[62ch] text-[1.0625rem] leading-[1.75]">{a.en}</p>
              <div className="mt-3 flex items-center gap-1"><span className="mr-2 text-sm font-semibold tabular-nums text-gold-ink">{surah.number}:{a.n}</span>
                <button type="button" data-action="save" aria-label={`Save or remove verse ${a.n}`} className={action}><Bookmark aria-hidden className="pointer-events-none size-[1.1rem]" /></button>
                <button type="button" data-action="copy" aria-label={`Copy verse ${a.n}`} className={action}><Copy aria-hidden className="pointer-events-none size-[1.1rem]" /></button>
              </div>
            </li>
          ))}
        </ol>
      </SurahReader>
      <nav aria-label="Surahs" className="mx-auto mt-10 flex max-w-[52rem] justify-between gap-6 px-5 font-semibold text-emerald">
        {prev ? <Link href={`/resources/quran/${prev.number}`} className="flex min-h-12 items-center gap-2"><ArrowLeft aria-hidden className="size-4" />{prev.name}</Link> : <span />}
        {next && <Link href={`/resources/quran/${next.number}`} className="flex min-h-12 items-center gap-2 text-right">{next.name}<ArrowRight aria-hidden className="size-4" /></Link>}
      </nav>
    </article>
  );
}
