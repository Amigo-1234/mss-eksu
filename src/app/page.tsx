import { CampaignFeature } from "@/components/campaign/campaign-feature";
import { DiscoverSection } from "@/components/home/discover-section";
import { EventsSection } from "@/components/home/events-section";
import { FlyerMarquee } from "@/components/home/flyer-marquee";
import { HappeningToday } from "@/components/home/happening-today";
import { NewcomerSection } from "@/components/home/newcomer-section";
import { QuickAccess } from "@/components/home/quick-access";
import { GallerySection } from "@/components/home/gallery-section";
import { HeroSection } from "@/components/home/hero-section";
import { NewsSection } from "@/components/home/news-section";
import { ReminderSection } from "@/components/home/reminder-section";
import { ServicesSection } from "@/components/home/services-section";
import { SupportSection } from "@/components/home/support-section";
import { TodaySection } from "@/components/prayer/today-section";
import { flyers } from "@/data/flyers";
import { getEvents, getNow, reminders } from "@/lib/content";

export default async function HomePage() {
  const now = await getNow();
  return (
    <div className="max-md:[--section:3.25rem]">
      <HeroSection />
      <FlyerMarquee flyers={flyers} />
      <QuickAccess />
      <TodaySection renderedAt={now}><HappeningToday events={await getEvents(now)} renderedAt={now} /></TodaySection>
      <DiscoverSection />
      <NewcomerSection />
      <EventsSection nowISO={now} />
      <ServicesSection />
      <CampaignFeature />
      <ReminderSection reminders={reminders} renderedAt={now} />
      <NewsSection />
      <GallerySection />
      <SupportSection />
    </div>
  );
}
