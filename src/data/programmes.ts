import { campus, photos } from "./images";

/** Programme areas from the published mission. Dated events live in events.ts and weekly ones in weekly.ts. */
export const programmeAreas = [
  { id: "worship", title: "Worship and Qur'an", body: "Congregational prayer, the Sunday Usrah Class and spiritual discussion through the week.", image: photos.congregation, links: [{ label: "Prayer times", href: "/prayer-times" }, { label: "Places to pray", href: "/prayer-locations" }] },
  { id: "dawah", title: "Lectures and da'wah", body: "Talks, reminders and Da'wah Weekend, the campaign that invites the whole campus to learn.", links: [{ label: "Da'wah Weekend", href: "/dawah-weekend" }, { label: "Lectures and audio", href: "/resources/lectures" }] },
  { id: "study", title: "Study support", body: "Study groups, mentorship and academic initiatives for every level.", image: campus.library, links: [{ label: "Academic support", href: "/academic-support" }] },
  { id: "sisters", title: "Sisters' programmes", body: "Sisters' Circle every Thursday, and the Sisters' Gathering: space to learn, share and ask questions together.", links: [{ label: "The sisters' page", href: "/sisters" }] },
  { id: "welfare", title: "Welfare and sponsorship", body: "Help for members in hardship, and support for students who might otherwise leave school.", links: [{ label: "Ask for help", href: "/welfare" }, { label: "Support this work", href: "/donate" }] },
  { id: "service", title: "Service and outreach", body: "Volunteering and projects that do good on campus and in Ado-Ekiti.", links: [{ label: "Offer your time", href: "#volunteer" }] },
];
