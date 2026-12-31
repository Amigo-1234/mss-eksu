import type { Metadata } from "next";
import { PrayerDashboard } from "@/components/prayer/prayer-dashboard";
import { getNow } from "@/lib/content";

export const metadata: Metadata = { title: "Prayer times in Ado-Ekiti", description: "Today's prayer times, a countdown to the next prayer, a monthly timetable and the Hijri calendar for Ado-Ekiti." };
export default async function PrayerTimesPage() {
  return <PrayerDashboard renderedAt={await getNow()} />;
}
