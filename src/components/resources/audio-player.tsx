"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play, SkipBack, SkipForward } from "lucide-react";
import type { AudioTrack } from "@/types/content";
import { cn } from "@/lib/utils";

const SPEEDS = [0.75, 1, 1.25, 1.5];
const clock = (s: number) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00");

/** Plays a queue of tracks. Nothing is downloaded until play is pressed. */
export function AudioPlayer({ tracks, title, subtitle, onTrackChange, tone = "light" }: { tracks: AudioTrack[]; title: string; subtitle?: string; onTrackChange?: (index: number | null) => void; tone?: "light" | "dark" }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [error, setError] = useState(false);
  const wantsPlay = useRef(false);

  const start = () => {
    const a = audio.current;
    if (!a) return;
    a.playbackRate = speed;
    wantsPlay.current = true;
    a.play().then(() => setError(false)).catch((e: DOMException) => e.name !== "AbortError" && setError(true));
  };
  const select = (i: number) => {
    if (i < 0 || i >= tracks.length) {
      wantsPlay.current = false;
      onTrackChange?.(null);
      return;
    }
    setIndex(i);
    setTime(0);
    setDuration(0);
  };
  // A new source loads after render; carry on playing if we already were.
  useEffect(() => {
    if (wantsPlay.current) {
      const a = audio.current;
      if (a) {
        a.playbackRate = speed;
        a.play().catch(() => {});
      }
      onTrackChange?.(index);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only a track change should trigger this
  }, [index]);

  const dark = tone === "dark";
  const icon = "grid size-11 place-items-center rounded-full disabled:opacity-35";
  return (
    <div className={cn("border-y py-5", dark ? "border-champagne/35 text-cream" : "border-line text-ink")}>
      <audio ref={audio} src={tracks[index].src} preload="none" onPlay={() => { setPlaying(true); onTrackChange?.(index); }} onPause={() => setPlaying(false)} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)} onEnded={() => select(index + 1)} onError={() => wantsPlay.current && setError(true)} />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button type="button" onClick={() => { if (playing) { wantsPlay.current = false; audio.current?.pause(); } else start(); }} aria-label={playing ? "Pause" : "Play"} className={cn("grid size-14 shrink-0 place-items-center rounded-full transition-transform active:scale-95", dark ? "bg-champagne text-burgundy-dark" : "bg-emerald text-white")}>
          {playing ? <Pause aria-hidden className="fill-current" /> : <Play aria-hidden className="translate-x-0.5 fill-current" />}
        </button>
        <div className="min-w-[11rem] flex-1"><p className="truncate font-semibold">{title}</p><p className="text-sm opacity-75">{tracks.length > 1 ? tracks[index].title : subtitle}{tracks.length > 1 && subtitle ? `, ${subtitle}` : ""}</p></div>
        <div className="flex items-center max-sm:-ml-2 max-sm:w-full">
          {tracks.length > 1 && <><button type="button" className={icon} disabled={index === 0} onClick={() => select(index - 1)} aria-label="Previous track"><SkipBack aria-hidden className="size-5" /></button><button type="button" className={icon} disabled={index === tracks.length - 1} onClick={() => select(index + 1)} aria-label="Next track"><SkipForward aria-hidden className="size-5" /></button></>}
          <label className="ml-1 max-sm:ml-auto"><span className="sr-only">Playback speed</span>
            <select value={speed} onChange={(e) => { const v = Number(e.target.value); setSpeed(v); if (audio.current) audio.current.playbackRate = v; }} className="min-h-11 bg-transparent px-1 font-semibold tabular-nums">{SPEEDS.map((s) => <option key={s} value={s} className="text-ink">{s}×</option>)}</select>
          </label>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-3 text-xs tabular-nums">
        <span>{clock(time)}</span>
        <input type="range" min={0} max={duration || 1} step={0.1} value={Math.min(time, duration || 1)} disabled={!duration} onChange={(e) => { const t = Number(e.target.value); if (audio.current) audio.current.currentTime = t; setTime(t); }} aria-label="Position" aria-valuetext={`${clock(time)} of ${clock(duration)}`} className={cn("h-8 min-w-0 flex-1", dark ? "accent-champagne" : "accent-forest")} />
        <span>{clock(duration)}</span>
      </div>
      {error && <p role="alert" className="mt-2 text-sm">The audio could not be loaded. Check your connection and try again.</p>}
    </div>
  );
}
