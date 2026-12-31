"use client";
import Link from "next/link";
import { useLocalStorage } from "@/hooks/use-local-storage";

export interface LastRead { surah: number; name: string; ayah: number }
export function ContinueReading() {
  const [last] = useLocalStorage<LastRead | null>("last-read", null);
  return (
    <Link href={last ? `/resources/quran/${last.surah}#ayah-${last.ayah}` : "/resources/quran/1"} className="group block border-l border-gold/60 pl-6">
      <span className="text-gold-light">{last ? "Continue reading" : "Begin with"}</span>
      <span className="display mt-1 block text-3xl leading-tight">{last ? `Surah ${last.name}` : "Surah Al-Faatiha"}</span>
      <span className="text-ivory/75">{last ? `Verse ${last.ayah}` : "The opening, seven verses"}</span>
    </Link>
  );
}
