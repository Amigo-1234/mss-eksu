import type { Opportunity } from "@/types/content";

const CHECKED = "2026-12-31";
/** Every entry links to the organisation that runs it. Closing dates are given only where that organisation states one. */
export const opportunities: Opportunity[] = [
  {
    id: "idice-tech-skills", title: "Free tech skills training", provider: "iDICE South-West, shared by EKSU", type: "Training",
    summary: "A free skills-to-job programme in Ekiti. Tracks include graphic design, data analysis, content marketing, product management, motion graphics, cybersecurity and basic coding.",
    eligibility: "Read the notice on the EKSU website for who can apply.",
    closesOn: null, dateNote: "Posted 21 September 2026 with no closing date. Check that it is still open.",
    href: "https://eksu.edu.ng/learn-tech-skills-for-free/", linkLabel: "Read the EKSU notice", lastChecked: CHECKED, source: "Ekiti State University website",
  },
  {
    id: "nelfund", title: "NELFUND student loan", provider: "Nigerian Education Loan Fund", type: "Student finance",
    summary: "The Federal Government's loan for fees and upkeep in public institutions. It is a loan, so read the repayment terms before you apply.",
    eligibility: "Students of public tertiary institutions whose school has sent their records to the Fund.",
    requirements: ["Your details must match your school's records", "Apply only on the official website"],
    closesOn: null, dateNote: "The window changes each session. The official website has the current dates.",
    href: "https://nelf.gov.ng/", linkLabel: "Go to nelf.gov.ng", lastChecked: CHECKED, source: "nelf.gov.ng",
  },
  {
    id: "mtn-scholarships", title: "MTN Foundation scholarships", provider: "MTN Foundation", type: "Scholarships",
    summary: "Yearly awards for students in public institutions, including one for science and technology courses and one for blind students.",
    eligibility: "Each award has its own level and grade requirement. Check the page for yours.",
    closesOn: null, dateNote: "Opens once a year. Look out for the next round.",
    href: "https://www.mtn.ng/scholarships/", linkLabel: "Go to mtn.ng", lastChecked: CHECKED, source: "mtn.ng",
  },
  {
    id: "dawah-weekend-paper", title: "Inter-Hostel Paper Presentation", provider: "MSSN EKSU, Da'wah Weekend", type: "Competitions",
    summary: "Hostels put forward a presenter for the 2026/2027 Da'wah Weekend.",
    eligibility: "Muslim students at EKSU, through their hostel.",
    closesOn: null, dateNote: "The entry date has not been announced.",
    href: "/dawah-weekend#competitions", linkLabel: "See the competition", lastChecked: CHECKED, source: "MSSN EKSU flyers, December 2026",
  },
  {
    id: "dawah-weekend-quran", title: "Inter-Faculty Qur'an Competition", provider: "MSSN EKSU, Da'wah Weekend", type: "Competitions",
    summary: "Faculties compete in recitation and memorisation at Da'wah Weekend.",
    eligibility: "Muslim students at EKSU, through their faculty.",
    closesOn: null, dateNote: "The entry date has not been announced.",
    href: "/dawah-weekend#competitions", linkLabel: "See the competition", lastChecked: CHECKED, source: "MSSN EKSU flyers, December 2026",
  },
  {
    id: "mssn-volunteer", title: "Volunteer with MSSN EKSU", provider: "MSSN EKSU", type: "Volunteering",
    summary: "Design, writing, photography, tutoring, cooking or sound. Real work to learn from and add to your CV.",
    eligibility: "Any student or alumnus who can give a little time.",
    closesOn: null, dateNote: "Open through the session.",
    href: "/contact?topic=volunteer", linkLabel: "Offer your time", lastChecked: CHECKED, source: "MSSN EKSU",
  },
];
