import type { Metadata } from "next";
import Link from "next/link";
import { ArticleCard } from "@/components/news/article-card";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { Button } from "@/components/ui/button";
import { getArticles, reminders } from "@/lib/content";

export const metadata: Metadata = { title: "Friday Letters", description: "A short weekly reflection for Jumu'ah from MSSN EKSU." };

export default async function FridayLettersPage() {
  const letters = (await getArticles()).filter((a) => a.category === "Friday Letters");
  const verse = reminders.find((r) => r.id === "r9") ?? reminders[0];
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-[52rem] px-5 pb-24 pt-14 md:pb-32 md:pt-24">
        <h1 className="display text-title text-emerald">Friday Letters</h1>
        {letters.length ? <div className="mt-10 border-b border-line">{letters.map((a) => <ArticleCard key={a.slug} article={a} />)}</div> : (
          <>
            <p className="mt-6 text-xl leading-relaxed text-muted">One page, once a week, to read on the way to Jumu&apos;ah. The first letter has not been written.</p>
            <h2 className="display mt-14 text-heading">What a letter will be</h2>
            <ul className="mt-4 divide-y divide-line border-y border-line text-lg">{["Short enough to finish in four minutes", "One verse or hadith, with its full reference", "Signed by the person who wrote it", "Read by someone qualified before it is published"].map((t) => <li key={t} className="py-4">{t}</li>)}</ul>
            <figure className="mt-16 rounded-[1.5rem] bg-sage p-6 sm:p-10">
              <figcaption className="font-semibold">In the meantime, a verse for today</figcaption>
              <p lang="ar" dir="rtl" className="arabic mt-3 text-3xl text-emerald">{verse.arabic}</p><blockquote className="mt-4 text-lg leading-relaxed">{verse.translation}</blockquote><p className="mt-3 text-muted">{verse.reference}, {verse.translator}</p>
            </figure>
            <div className="mt-8 flex flex-wrap gap-3"><Button asChild><Link href="/resources/quran/18">Read Surah al-Kahf</Link></Button><Button asChild variant="outline"><Link href="/contact?topic=press">Offer to write one</Link></Button></div>
            <ConfirmNote className="mt-10">Whether MSSN EKSU wants this series, who will edit it and who will review the religious content.</ConfirmNote>
          </>
        )}
      </div>
    </section>
  );
}
