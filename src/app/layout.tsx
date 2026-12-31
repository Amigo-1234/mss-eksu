import type { Metadata, Viewport } from "next";
import { Amiri, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { announcements } from "@/data/announcements";
import { site } from "@/config/site";
import { ArchDefs } from "@/components/ornament/arch";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { SiteHeader } from "@/components/layout/site-header";
import { MobileDock } from "@/components/layout/mobile-dock";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["600"], display: "swap" });
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "MSSN EKSU | Muslim Students' Society of Nigeria, Ekiti State University", template: "%s | MSSN EKSU" },
  description: site.description,
  openGraph: { type: "website", siteName: "MSSN EKSU", locale: "en_NG", images: [{ url: "/og/default.jpg", width: 1200, height: 630, alt: "MSSN EKSU: Rooted in Faith. United in Purpose." }] },
  twitter: { card: "summary_large_image" },
  robots: site.preview ? { index: false, follow: false, nocache: true } : { index: true, follow: true },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light", width: "device-width", initialScale: 1, viewportFit: "cover" };

const announcement = announcements[0];
const beforePaint = `try{if(localStorage.getItem("mssn:announcement")===${JSON.stringify(JSON.stringify(announcement?.id))})document.documentElement.classList.add("no-announcement")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-NG" className={`${jakarta.variable} ${cormorant.variable} ${amiri.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
        <a href="#main" className="fixed left-4 top-3 z-[70] -translate-y-24 rounded-[3px] bg-emerald px-5 py-3 font-semibold text-white transition-transform focus:translate-y-0">Skip to content</a>
        <ArchDefs />
        {announcement && <AnnouncementBar item={announcement} />}
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <SiteFooter />
        <MobileDock />
      </body>
    </html>
  );
}
