import type { ImageAsset } from "@/types/content";
import { dawahWeekend } from "./campaign";

export interface Flyer extends ImageAsset { id: string; title: string; detail: string; href: string }
const flyer = (id: string, width: number, height: number, title: string, detail: string, href: string, alt: string): Flyer => ({
  id, src: `/images/flyers/${id}.jpg`, width, height, title, detail, href, alt,
});
const { earlyBird, lateBird } = dawahWeekend.fees;
const REGISTER = "/dawah-weekend#registration";

/**
 * MSSN EKSU's own flyers, in display order. The foot of each one, which prints
 * officers' personal phone numbers, is cropped away.
 */
export const flyers: Flyer[] = [
  flyer("dawah-weekend-registration", 864, 995, "Register for Da'wah Weekend", `₦${earlyBird.amount.toLocaleString("en-NG")} until ${earlyBird.until}`, REGISTER,
    `Da'wah Weekend 2026/2027 flyer. Theme: Didactic Perspicacity. Memory verses: Surah Luqman 13 to 19. Early bird ₦${earlyBird.amount.toLocaleString("en-NG")}, late bird ₦${lateBird.amount.toLocaleString("en-NG")}.`),
  flyer("quran-competition", 1080, 883, "Inter-Faculty Qur'an Competition", "Da'wah Weekend", "/dawah-weekend#competitions", "Flyer for the Inter-Faculty Qur'an Competition, with a raised hand holding a green and gold Qur'an."),
  flyer("coordinated-taleem", 1080, 1008, "Coordinated Ta'leem", "Five subjects, for every Muslim student", "/news/coordinated-taleem", "Coordinated Ta'leem flyer listing Tawheed, Seerah, Adab, Fiqh and Tafseer, starting Saturday 5 December 2026."),
  flyer("paper-presentation", 1080, 883, "Inter-Hostel Paper Presentation", "Da'wah Weekend", "/dawah-weekend#competitions", "Flyer for the Inter-Hostel Paper Presentation, drawn as a postage stamp with one corner peeling back."),
  flyer("usrah-week-5", 1080, 942, "Usrah Class", "Sundays at 9:30 am", "/programmes#week", "Usrah Class week 5 flyer: Importance of Seeking Islamic Knowledge, with Ustadh Ahmad Rufai Babatunde, 29 November 2026."),
  flyer("dawah-weekend-theme", 1080, 1165, "Didactic Perspicacity", "The theme of Da'wah Weekend", "/dawah-weekend", "Da'wah Weekend 2026/2027 flyer in gold and burgundy: a weekend of spreading the light of Islam. Theme: Didactic Perspicacity."),
  flyer("sisters-circle", 864, 951, "Sisters' Circle", "Thursdays, right after Zuhr", "/sisters", "Sisters' Circle week 5 flyer: a safe space for Muslim sisters to learn, share and ask questions, 3 December 2026."),
  flyer("freshers-orientation-gate", 1024, 1113, "Freshers' Orientation", "5 December 2026", "/events/freshers-orientation-2026", "Freshers' Orientation flyer with a drawing of the EKSU main gate. Speaker: Prof. Abduroheem Kamaldeen."),
  flyer("sisters-gathering", 992, 1134, "Sisters' Gathering", "27 November 2026", "/events/sisters-gathering-2026", "Sisters' Gathering flyer with white blossom and gold lettering: a day of sisterhood, love, learning and beautiful memories."),
  flyer("usrah-week-4", 1080, 942, "Usrah Class, week 4", "22 November 2026", "/events/usrah-class-week-4", "Usrah Class week 4 flyer: Al-Jannah, what are the means of attaining it? With Ustadh Ali Hasan (Ad-daheey)."),
  flyer("freshers-orientation", 864, 938, "Freshers' Orientation", "Your MSSN family is waiting", "/freshers", "Freshers' Orientation flyer: new campus, new friends, new experiences, but the same deen. Saturday 5 December 2026, 9:30 am, Science Twin Hall."),
  flyer("conference-appreciation", 664, 952, "Conference of Ekiti Muslim Students", "A note of thanks", "/news/higher-institution-conference", "Appreciation note from the MSSN Ekiti State Area Unit after the Higher Institution Conference of Ekiti Muslim Students."),
];
