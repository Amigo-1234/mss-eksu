"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { ChevronDown, LocateFixed, Map as MapIcon, Navigation } from "lucide-react";
import { site } from "@/config/site";
import type { PlaceArea, PrayerLocation } from "@/types/content";
import { useMssn } from "@/hooks/use-mssn";
import { dayToDate, formatDate } from "@/lib/dates";
import { formatDistance, kilometres, type Point } from "@/lib/distance";
import { matches } from "@/lib/match";
import { compose, whatsappTo } from "@/lib/messages";
import { cn, plural } from "@/lib/utils";
import { SaveIcon } from "@/components/resources/save-button";
import { WhatsAppShare } from "@/components/shared/whatsapp-share";
import { Button } from "@/components/ui/button";
import { Chip, ChipRow, SearchField } from "@/components/ui/fields";

const PlacesMap = dynamic(() => import("./places-map"), { ssr: false, loading: () => <p role="status" className="grid h-full place-items-center text-muted">Loading the map</p> });
type Locate = "idle" | "asking" | "ok" | "denied" | "failed" | "none";
const locateText: Record<Locate, string> = {
  idle: "", asking: "Waiting for your permission", ok: "Sorted by distance. Your position stays on this device and is forgotten when you leave.",
  denied: "Location is off for this website, which is fine. Choose an area, or read the directions below.",
  failed: "Your phone could not find its position. Try again outdoors, or choose an area.",
  none: "This browser cannot share a location. Choose an area instead.",
};

export function PlaceFinder({ places }: { places: PrayerLocation[] }) {
  const { prefs, update, ready } = useMssn();
  const [query, setQuery] = useState("");
  const [area, setArea] = useState<PlaceArea | "All">("All");
  const [me, setMe] = useState<Point | null>(null);
  const [locate, setLocate] = useState<Locate>("idle");
  const [map, setMap] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  // A link such as /prayer-locations#mini-masjid opens that place.
  useEffect(() => {
    const read = () => { const id = location.hash.slice(1); if (places.some((p) => p.id === id)) setOpen(id); };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [places]);

  const near = () => {
    if (!navigator.geolocation) return setLocate("none");
    setLocate("asking");
    navigator.geolocation.getCurrentPosition(
      (p) => { setMe({ latitude: p.coords.latitude, longitude: p.coords.longitude }); setLocate("ok"); },
      (e) => setLocate(e.code === e.PERMISSION_DENIED ? "denied" : "failed"),
      { timeout: 12000, maximumAge: 60000 },
    );
  };
  const shown = places
    .filter((p) => (area === "All" || p.area === area) && matches(query, p.name, p.directions, p.area, ...p.uses))
    .map((p) => ({ p, km: me && p.coordinates ? kilometres(me, p.coordinates) : null }))
    .sort((a, b) => (me ? (a.km ?? 1e9) - (b.km ?? 1e9) : 0));

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto_auto]">
        <SearchField label="Search by name or landmark" value={query} onChange={(e) => setQuery(e.target.value)} />
        <Button onClick={near} disabled={locate === "asking"}><LocateFixed aria-hidden />Find near me</Button>
        <Button variant="outline" aria-expanded={map} onClick={() => setMap(!map)}><MapIcon aria-hidden />{map ? "Hide the map" : "Show the map"}</Button>
      </div>
      <ChipRow label="Area" className="mt-4">{(["All", "On campus", "In town"] as const).map((a) => <Chip key={a} on={area === a} onClick={() => setArea(a)}>{a === "All" ? "Everywhere" : a}</Chip>)}</ChipRow>
      <p role="status" className="mt-3 min-h-6 text-muted">{locateText[locate]}</p>
      {me && shown.some((x) => x.km === null) && <p className="text-sm text-muted">Places without a distance have directions but no recorded position yet.</p>}

      {map && (
        <figure className="mt-4">
          <div className="h-[min(26rem,60svh)] overflow-hidden rounded-[1.5rem] border border-line bg-sage"><PlacesMap places={shown.map((x) => x.p)} me={me} onChoose={setOpen} /></div>
          <figcaption className="mt-3 max-w-[70ch] text-sm text-muted">The dashed circle is the main campus, roughly. The two campus mosques are not pinned because nobody has recorded their exact position yet. Map pictures come from OpenStreetMap.</figcaption>
        </figure>
      )}

      <h2 className="sr-only">Prayer places</h2>
      <p role="status" className="sr-only">{plural(shown.length, "place")} shown</p>
      <ul className="mt-8 border-b border-line">
        {shown.map(({ p, km }) => {
          const on = open === p.id;
          const preferred = ready && prefs.place === p.id;
          const facts: [string, string | null][] = [
            ["Congregational times", p.congregation ? Object.entries(p.congregation.times).map(([k, v]) => `${k} ${v}`).join(", ") : null],
            ["Friday prayer", p.jumuah ? p.jumuah.time : null],
            ["Place for ablution", p.ablution], ["Space for sisters", p.sisters], ["Step-free access", p.access],
          ];
          const known = facts.filter(([, v]) => v);
          const missing = facts.filter(([, v]) => !v).map(([k]) => k.toLowerCase());
          return (
            <li key={p.id} id={p.id} className="scroll-mt-28 border-t border-line">
              <button type="button" aria-expanded={on} aria-controls={`${p.id}-more`} onClick={() => setOpen(on ? null : p.id)} className="group grid w-full gap-x-8 gap-y-2 py-7 text-left sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)_auto] sm:items-baseline">
                <span><span className="display block text-heading transition-colors group-hover:text-forest">{p.name}</span><span className="mt-1 block text-sm font-semibold text-laterite">{p.area}{km !== null && `, ${formatDistance(km)} away`}{preferred && ", your usual place"}</span></span>
                <span className="text-muted">{p.directions}</span>
                <ChevronDown aria-hidden className={cn("size-5 self-center text-gold transition-transform duration-300 max-sm:hidden", on && "rotate-180")} />
              </button>
              {on && (
                <div id={`${p.id}-more`} className="grid animate-[fade-in_.35s] gap-x-16 gap-y-8 pb-10 lg:grid-cols-2">
                  <div>
                    <dl className="divide-y divide-line border-y border-line">
                      {p.uses.length > 0 && <div className="py-3.5"><dt className="text-sm text-muted">Used for</dt><dd className="font-semibold">{p.uses.join(". ")}</dd></div>}
                      {known.map(([k, v]) => <div key={k} className="py-3.5"><dt className="text-sm text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
                      <div className="py-3.5"><dt className="text-sm text-muted">Not known yet</dt><dd>{missing.join(", ")}</dd></div>
                      <div className="py-3.5"><dt className="text-sm text-muted">Checked</dt><dd>{formatDate(dayToDate(p.lastChecked))}. {p.verification.status === "unconfirmed" ? "From a public map. Not yet visited by MSSN EKSU." : p.verification.status === "published" ? "From MSSN EKSU's own flyers." : "Confirmed by MSSN EKSU."}</dd></div>
                    </dl>
                  </div>
                  <div className="space-y-5">
                    <div className="flex flex-wrap gap-2.5">
                      {p.coordinates
                        ? <Button asChild size="sm"><a href={`https://www.google.com/maps/dir/?api=1&destination=${p.coordinates.latitude},${p.coordinates.longitude}`} target="_blank" rel="noopener"><Navigation aria-hidden />Directions</a></Button>
                        : <Button asChild size="sm"><a href={whatsappTo(compose([`Please, how do I get to the ${p.name}?`]))} target="_blank" rel="noopener"><Navigation aria-hidden />Ask for directions</a></Button>}
                      <Button size="sm" variant="outline" aria-pressed={preferred} onClick={() => update({ place: preferred ? null : p.id })}>{preferred ? "Your usual place" : "Make this my usual place"}</Button>
                      <WhatsAppShare size="sm" variant="outline" text={`${p.name}. ${p.directions}`} path={`/prayer-locations#${p.id}`} label="Share" />
                      <SaveIcon item={{ id: `place-${p.id}`, kind: "place", title: p.name, excerpt: p.directions, href: `/prayer-locations#${p.id}` }} />
                    </div>
                    <p className="max-w-[48ch] text-muted">Pray here often? Tell us the times, where to make wudu and whether there is space for sisters. <a className="link-line font-semibold text-emerald" href={whatsappTo(compose([`About the ${p.name}:`]))} target="_blank" rel="noopener">Send what you know</a></p>
                    {site.preview && <p className="text-[0.8125rem] text-muted">Source: {p.verification.source}</p>}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {!shown.length && <p className="border-b border-line py-10 text-lg text-muted">No place matches that. Try “masjid”, or choose Everywhere.</p>}
    </div>
  );
}
