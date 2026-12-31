import type { AcademicLevel } from "@/types/content";
import { findDepartment, levelsFor } from "@/data/faculties";
import { interests } from "@/data/interests";
import { prayerLocations } from "@/data/locations";

/**
 * A visitor's own choices, kept in their browser and nowhere else.
 * When accounts exist, `useMssn` can read the same shape from a server.
 */
export interface MssnPreferences {
  version: 1;
  faculty: string | null;
  department: string | null;
  level: AcademicLevel | null;
  interests: string[];
  place: string | null;
  /** Last step reached in the welcome journey, so it can be resumed. */
  step: number;
  finished: boolean;
}
export const PREFERENCES_KEY = "my-mssn";
export const emptyPreferences: MssnPreferences = { version: 1, faculty: null, department: null, level: null, interests: [], place: null, step: 0, finished: false };

/** Accepts anything found in storage and returns a valid record. Unknown values are dropped, not trusted. */
export function readPreferences(raw: unknown): MssnPreferences {
  if (!raw || typeof raw !== "object") return emptyPreferences;
  const r = raw as Partial<MssnPreferences>;
  // Later versions: upgrade older records here, one version at a time.
  const { faculty, department } = findDepartment(r.faculty, r.department);
  const level = levelsFor(department?.years ?? 6).find((l) => l === r.level) ?? null;
  return {
    version: 1,
    faculty: faculty?.id ?? null,
    department: department?.id ?? null,
    level,
    interests: Array.isArray(r.interests) ? interests.filter((i) => r.interests!.includes(i.id)).map((i) => i.id) : [],
    place: prayerLocations.some((p) => p.id === r.place) ? r.place! : null,
    step: Number.isInteger(r.step) ? Math.max(0, r.step!) : 0,
    finished: r.finished === true,
  };
}
export const hasChoices = (p: MssnPreferences) => !!(p.faculty || p.level || p.place || p.interests.length || p.finished);
