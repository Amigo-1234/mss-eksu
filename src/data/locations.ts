import type { PrayerLocation } from "@/types/content";
import { FLYERS, places } from "./weekly";

/** The middle of the main campus, for orientation only. Not a prayer place. */
export const campusCentre = { latitude: 7.712, longitude: 5.251, source: "Wikipedia, Ekiti State University" };

/**
 * Real places only. `coordinates` stays null until a member has stood there and
 * recorded the position, so the map never sends anyone to the wrong building.
 */
export const prayerLocations: PrayerLocation[] = [
  {
    id: "mini-masjid", name: places.miniMasjid.name, area: "On campus", directions: places.miniMasjid.directions,
    coordinates: null, uses: ["Usrah Class, Sundays at 9:30 am", "Sisters' Circle, Thursdays after Zuhr"],
    congregation: null, jumuah: null, ablution: null, access: null,
    sisters: "Sisters' Circle meets here every Thursday.",
    lastChecked: "2026-12-31", verification: FLYERS,
  },
  {
    id: "central-mosque", name: places.centralMosque.name, area: "On campus", directions: "On the main campus. The flyers do not describe the route, so ask us and someone will point you there.",
    coordinates: null, uses: ["Some larger Usrah classes"],
    congregation: null, jumuah: null, ablution: null, access: null, sisters: null,
    lastChecked: "2026-12-31", verification: FLYERS,
  },
  {
    id: "ansar-ud-deen-ado", name: "Ansar-ud-Deen Mosque", area: "In town", directions: "In Ado-Ekiti town, away from the campus. Open the map for the way there.",
    coordinates: { latitude: 7.62178, longitude: 5.22338, source: "OpenStreetMap, way 858954914" },
    uses: [], congregation: null, jumuah: null, ablution: null, access: null, sisters: null,
    lastChecked: "2026-12-31",
    verification: { status: "unconfirmed", source: "https://www.openstreetmap.org/way/858954914", note: "Mapped by OpenStreetMap contributors. MSSN EKSU has not visited to confirm it." },
  },
];
