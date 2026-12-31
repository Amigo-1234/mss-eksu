import type { Metadata } from "next";
import Link from "next/link";
import { LetterGrid, LetterPractice, VowelRow } from "@/components/learning/arabic-letters";
import { letters } from "@/data/arabic";
import { ConfirmNote } from "@/components/shared/confirm-note";
import { PageHero } from "@/components/shared/page-hero";

export const metadata: Metadata = { title: "Arabic letters", description: "Learn the 28 Arabic letters, how they join and the short vowels." };
const group = (sun: boolean) => letters.filter((l) => l.sun === sun).map((l) => l.char).join(" ");

export default function ArabicPage() {
  return (
    <>
      <PageHero tone="sage" title="Read the Arabic letters" lead="Twenty-eight letters, read from right to left. Tap one to meet it." />
      <section id="letters" className="bg-ivory"><div className="shell section"><LetterGrid /></div></section>
      <section id="vowels" className="bg-white"><div className="shell section">
        <h2 className="display text-title">The short vowels</h2><p className="mb-9 mt-4 max-w-[54ch] text-lg text-muted">Small marks tell you how to voice a letter. Here they are on Ba.</p><VowelRow />
        <h2 className="display mt-20 text-heading">Sun letters and moon letters</h2>
        <p className="mt-3 max-w-[60ch] text-lg text-muted">Before a sun letter the l of <em>al</em> is not heard: ash-shams, the sun. Before a moon letter it is: al-qamar, the moon.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2"><div className="rounded-[1.5rem] bg-stone p-6"><h3 className="font-semibold">Sun letters</h3><p lang="ar" className="arabic text-3xl">{group(true)}</p></div><div className="rounded-[1.5rem] bg-emerald p-6 text-ivory"><h3 className="font-semibold">Moon letters</h3><p lang="ar" className="arabic text-3xl text-gold-light">{group(false)}</p></div></div>
      </div></section>
      <section id="practice" className="bg-ivory"><div className="shell section"><h2 className="display text-title">Test yourself</h2><p className="mb-9 mt-4 text-lg text-muted">Nothing is scored or saved.</p><LetterPractice />
        <p className="mt-16 max-w-[56ch] border-t border-line pt-6 text-lg text-muted">Letters on a screen are a beginning. For the sounds you need someone who can hear you. <Link href="/contact?topic=classes" className="link-line font-semibold text-emerald">Ask about a class</Link>, or follow along in <Link href="/resources/quran/1" className="link-line font-semibold text-emerald">al-Fatihah</Link>.</p>
        <ConfirmNote className="mt-6">A qualified Arabic teacher should check the sound descriptions before launch.</ConfirmNote>
      </div></section>
    </>
  );
}
