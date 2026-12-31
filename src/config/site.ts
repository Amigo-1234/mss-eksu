import type { BankAccount, Verification } from "@/types/content";

const OLD_SITE = "https://mssn-eksu.vercel.app";

/**
 * Central organisation settings. When a dashboard exists, this is the record
 * behind "Website settings".
 */
export const site = {
  name: "MSSN EKSU",
  legalName: "Muslim Students' Society of Nigeria",
  branch: "Ekiti State University Branch",
  city: "Ado-Ekiti, Ekiti State",
  description:
    "The Muslim Students' Society of Nigeria, Ekiti State University Branch: prayer times, programmes, learning resources and a community for Muslim students at EKSU.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  timeZone: "Africa/Lagos",

  /**
   * Private proposal mode. While true: search engines are blocked, "to confirm"
   * notes are visible, and the footer says this is not an official publication.
   */
  preview: process.env.NEXT_PUBLIC_SITE_LIVE !== "true",

  logo: { src: "/brand/mssn-eksu-logo.png", width: 316, height: 88 },
} as const;

interface ContactPoint {
  label: string;
  value: string;
  href: string;
  verification: Verification;
}

const FLYERS = "Flyers on the MSSN EKSU Facebook page, November and December 2026";

export const contact: { phone: ContactPoint; whatsapp: ContactPoint; email: ContactPoint } = {
  phone: {
    label: "Phone",
    value: "0814 586 9207",
    href: "tel:+2348145869207",
    verification: { status: "published", source: FLYERS },
  },
  whatsapp: {
    label: "WhatsApp",
    value: "0906 617 1826",
    href: "https://wa.me/2349066171826",
    verification: {
      status: "unconfirmed",
      source: `${OLD_SITE}/contact`,
      note: "From the old website. The current flyers do not say which number uses WhatsApp.",
    },
  },
  email: {
    label: "Email",
    value: "mssneksu2@gmail.com",
    href: "mailto:mssneksu2@gmail.com",
    verification: { status: "published", source: FLYERS },
  },
};

/** The flyers also name Facebook, YouTube and TikTok, but not their addresses. Add the links here. */
export const socialLinks: { network: "instagram" | "facebook" | "youtube" | "tiktok"; label: string; handle: string; href: string }[] = [
  { network: "instagram", label: "Instagram", handle: "@mssneksu2", href: "https://www.instagram.com/mssneksu2" },
];

export const donations: { live: boolean; account: BankAccount } = {
  /** Keep false until the executives confirm the account and authorise giving. */
  live: false,
  account: {
    bank: "UBA",
    accountName: "MSSN EKSU",
    accountNumber: "2071004228",
    verification: {
      status: "unconfirmed",
      source: "2026/2027 Da'wah Weekend flyer; same details on the old homepage",
    },
  },
};
