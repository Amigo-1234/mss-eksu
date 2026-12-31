import type { Metadata } from "next";
import { Suspense } from "react";
import { adhkar, duas } from "@/lib/content";
import { AdhkarReader } from "@/components/resources/adhkar-reader";
import { ConfirmNote } from "@/components/shared/confirm-note";

export const metadata: Metadata = { title: "Adhkar and duas", description: "Morning and evening remembrances and daily duas, each with its source." };
export default function AdhkarPage() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-[52rem] px-5 pb-24 pt-12 md:pt-20">
        <h1 className="display text-title text-emerald">Adhkar and duas</h1>
        <p className="mb-8 mt-4 max-w-[54ch] text-lg text-muted">Tap to count as you read. Your progress is kept on this device and starts fresh each day.</p>
        <Suspense fallback={<p role="status" className="min-h-screen py-10 text-muted">Opening adhkar</p>}><AdhkarReader sets={{ ...adhkar, duas }} /></Suspense>
        <ConfirmNote className="mt-10">Every text is copied from its named source by a script. Please have a knowledgeable member review the selection, repetition counts and English wording before launch. The hadith translations are from published editions and need permission or replacement.</ConfirmNote>
      </div>
    </section>
  );
}
