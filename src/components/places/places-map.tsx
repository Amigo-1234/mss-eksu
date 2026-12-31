"use client";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import type { PrayerLocation } from "@/types/content";
import { campusCentre } from "@/data/locations";
import type { Point } from "@/lib/distance";

const pin = (colour: string, label: string) => L.divIcon({
  className: "", iconSize: [34, 42], iconAnchor: [17, 42], popupAnchor: [0, -40],
  html: `<svg width="34" height="42" viewBox="0 0 100 125" role="img" aria-label="${label}"><path d="M0 125V52C0 27 31 19 50 0C69 19 100 27 100 52V125Z" fill="${colour}" stroke="#fff" stroke-width="6"/></svg>`,
});
const text = (title: string, body: string) => {
  const d = document.createElement("div");
  const b = document.createElement("strong");
  b.textContent = title;
  d.append(b, document.createElement("br"), body);
  return d;
};

/** Loaded only after the visitor asks for it, because map tiles cost data. */
export default function PlacesMap({ places, me, onChoose }: { places: PrayerLocation[]; me: Point | null; onChoose: (id: string) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const choose = useRef(onChoose);
  useEffect(() => { choose.current = onChoose; }, [onChoose]);

  useEffect(() => {
    if (!box.current) return;
    const m = L.map(box.current, { scrollWheelZoom: false, zoomControl: false }).setView([campusCentre.latitude, campusCentre.longitude], 12);
    L.control.zoom({ position: "bottomright" }).addTo(m);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(m);
    map.current = m;
    return () => { m.remove(); map.current = null; };
  }, []);

  useEffect(() => {
    const m = map.current;
    if (!m) return;
    const group = L.featureGroup();
    L.circle([campusCentre.latitude, campusCentre.longitude], { radius: 700, color: "#116149", weight: 2, dashArray: "6 6", fillOpacity: 0.08 }).bindPopup(text("EKSU main campus", "Approximate area, for orientation.")).addTo(group);
    for (const p of places) {
      if (!p.coordinates) continue;
      const at: L.LatLngTuple = [p.coordinates.latitude, p.coordinates.longitude];
      L.marker(at, { icon: pin(p.verification.status === "unconfirmed" ? "#a8472a" : "#073d30", p.name), title: p.name, alt: p.name }).bindPopup(text(p.name, p.directions)).on("click", () => choose.current(p.id)).addTo(group);
    }
    if (me) L.circleMarker([me.latitude, me.longitude], { radius: 8, color: "#fff", weight: 3, fillColor: "#1d6fd8", fillOpacity: 1 }).bindPopup("You are here").addTo(group);
    group.addTo(m);
    m.fitBounds(group.getBounds(), { padding: [36, 36], maxZoom: 15 });
    return () => { group.remove(); };
  }, [places, me]);

  return <div ref={box} role="region" aria-label="Map of prayer places" className="isolate h-full w-full" />;
}
