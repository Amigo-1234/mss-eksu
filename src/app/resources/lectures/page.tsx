import type { Metadata } from "next";
import Link from "next/link";
import { lectures, memoryLaneTracks, recitation } from "@/data/lectures";
import { AudioPlayer } from "@/components/resources/audio-player";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHero } from "@/components/shared/page-hero";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Lectures and audio", description: "Recitation and recorded lectures from MSSN EKSU." };
export default function LecturesPage() {
  const audio = lectures.filter((l) => l.format === "audio");
  const video = lectures.filter((l) => l.format === "video");
  return (
    <>
      <PageHero tone="sage" title="Listen at your own pace" lead="Nothing downloads until you press play, so your data is safe." />
      <section className="bg-white">
        <div className="shell section grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 className="display text-heading">Recitation</h2>
            <p className="mb-6 mt-2 text-muted">Surah Luqman, verses 13–19, the <Link href="/dawah-weekend#memory-lane" className="link-line font-semibold text-emerald">Da&apos;wah Weekend</Link> passage.</p>
            <AudioPlayer tracks={memoryLaneTracks} title="Surah Luqman, 13–19" subtitle={recitation.reciter} />
            <p className="mt-4 text-sm text-muted">Every surah has its own player in the <Link href="/resources/quran" className="link-line font-semibold text-emerald">Qur&apos;an reader</Link>.</p>
          </div>
          <div className="space-y-12">
            {[{ t: "Audio lectures", l: audio, b: "Recordings from MSSN EKSU programmes will be posted here, with the speaker's permission." }, { t: "Video lectures", l: video, b: "Videos will open only when you choose them, to save data." }].map((g) => (
              <div key={g.t}><h2 className="display mb-5 text-heading">{g.t}</h2>
                {g.l.length ? g.l.map((x) => <AudioPlayer key={x.id} tracks={x.tracks} title={x.title} subtitle={x.speaker} />) : <EmptyState title="No recordings yet" body={g.b} />}
              </div>
            ))}
            <Button asChild variant="outline"><Link href="/contact?topic=media">Send us a recording</Link></Button>
          </div>
        </div>
      </section>
    </>
  );
}
