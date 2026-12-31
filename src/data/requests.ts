import type { RequestKind } from "@/components/shared/request-form";

const name = { id: "name", label: "Your name", optional: true };
const course = { id: "course", label: "Department and level", optional: true };
const message = { id: "message", label: "Your message", long: true };
const OFFICERS = "It reaches the officers who look after the MSSN EKSU phone and email.";

export const academicRequests: RequestKind[] = [
  { id: "tutorial", label: "Ask for a tutorial", about: "Tell us the course and what is hard about it. If a few people ask for the same one, it is easier to arrange.", fields: [{ id: "code", label: "Course code and title", hint: "For example, MTH 101" }, { id: "topic", label: "What you need help with", long: true }, { id: "when", label: "Days that suit you", optional: true }, name, course] },
  { id: "tutor", label: "Volunteer to tutor", about: "You do not need a first class, only a course you understand and the patience to explain it.", fields: [{ id: "code", label: "Courses you can teach" }, { id: "when", label: "Days that suit you", optional: true }, { id: "name", label: "Your name" }, course] },
  { id: "group", label: "Start a study group", about: "Give us the course and we can point people to you.", fields: [{ id: "code", label: "Course code and title" }, { id: "place", label: "Where and when you could meet", optional: true }, { id: "name", label: "Your name" }, course] },
  { id: "material", label: "Share notes or past questions", about: "Share only what you wrote or have permission to give out. We cannot publish scanned textbooks.", fields: [{ id: "code", label: "Course code and title" }, { id: "what", label: "What you have", long: true }, name] },
];

export const welfareRequests: RequestKind[] = [
  { id: "money", label: "Money or food", about: `Say what you need and by when. ${OFFICERS}`, fields: [message, { ...name, hint: "You can leave this out and ask to talk first." }] },
  { id: "housing", label: "Somewhere to stay", about: `Say where you are now and how long you have. ${OFFICERS}`, fields: [message, name] },
  { id: "health", label: "Illness or a loss", about: `Tell us who needs a visit, a call or a prayer. ${OFFICERS}`, fields: [message, name] },
  { id: "low", label: "Feeling low", about: "You only have to write “Can someone call me?”. If you might harm yourself, do not wait for a reply here. Tell someone near you now and go to the nearest hospital.", fields: [message, name] },
  { id: "talk", label: "I'd rather just talk", about: `Send a short message and ask for a call. ${OFFICERS}`, fields: [{ id: "message", label: "Your message", hint: "One line is enough.", long: true }, name] },
];

export const askRequests: RequestKind[] = [
  { id: "general", label: "General", about: `Anything about the Society and its programmes. ${OFFICERS}`, fields: [message, name] },
  { id: "academic", label: "Academic", about: `Courses, registration, study help. ${OFFICERS} For official rules, ask your department too.`, fields: [message, name, course] },
  { id: "religious", label: "Religious", about: "MSSN EKSU can pass a question to someone qualified to answer it. This website never answers religious questions itself, and no computer does it for us.", fields: [{ ...message, label: "Your question" }, name] },
  { id: "money", label: "Fees and money", about: `If fees are the problem, say so early. ${OFFICERS}`, fields: [message, name] },
];

export const feedbackRequests: RequestKind[] = [
  { id: "idea", label: "A suggestion", about: "What should we start, stop or do better?", fields: [message, name] },
  { id: "complaint", label: "A complaint", about: `Say what happened, when, and what would put it right. ${OFFICERS} If it is about one of them, say you would like to speak to the Ameer or Ameerah.`, fields: [{ ...message, label: "What happened" }, { id: "want", label: "What would put it right", optional: true }, name] },
  { id: "website", label: "A problem with this website", about: "Tell us the page and what you expected. A wrong date or name matters as much as a broken button.", fields: [{ id: "page", label: "Which page" }, message] },
  { id: "thanks", label: "Something that went well", about: "People give their evenings to this. It helps them to hear it.", fields: [message, name] },
];

export const alumniRequests: RequestKind[] = [
  { id: "mentor", label: "Mentor a student", about: "One call a month with someone in your field is plenty.", fields: [{ id: "name", label: "Your name" }, { id: "field", label: "What you studied and what you do now" }, { id: "time", label: "How much time you have", optional: true }] },
  { id: "sponsor", label: "Sponsor", about: "Fees for a student, a programme, or books. Payment details are shared only after the executives confirm them.", fields: [{ id: "name", label: "Your name" }, { id: "what", label: "What you would like to support", long: true }] },
  { id: "record", label: "Share a record", about: "Names, dates, photographs and programme books are all welcome. Say where each one comes from.", fields: [{ id: "name", label: "Your name" }, { id: "years", label: "Your years at EKSU" }, { id: "what", label: "What you remember or have", long: true }] },
  { id: "touch", label: "Keep in touch", about: "Tell us where you are. The Society has no alumni list online yet, so this simply starts a conversation.", fields: [{ id: "name", label: "Your name" }, { id: "years", label: "Your years at EKSU", optional: true }, { id: "where", label: "Where you are now", optional: true }] },
];

export const sistersRequests: RequestKind[] = [
  { id: "sister", label: "I would like a sister to reply, please.", about: "Your message opens addressed to MSSN EKSU. It asks for a sister to reply. We do not publish any sister's own number.", fields: [{ id: "message", label: "Your message", hint: "It will open with “I would like a sister to reply, please.”", long: true }, name] },
];
