import type { AcademicResource, TutorialSession } from "@/types/content";

const LIBRARY = "Listed on the EKSU e-library page";
const EKSU = "Ekiti State University website";
const FREE = "Free to read, no account";

/** Openly available or listed by the university. No copyrighted uploads. */
export const academicResources: AcademicResource[] = [
  { id: "eksu-library", title: "Ifedayo Oladapo Library", summary: "The university library's own site, with services and opening information.", type: "Library", href: "https://ifedayooladapolib.eksu.edu.ng/", access: "Open to everyone", source: EKSU },
  { id: "eksu-elibrary", title: "EKSU e-library list", summary: "Every database the university has arranged access to, with instructions.", type: "Library", href: "https://eksu.edu.ng/e-library-resources/", access: "Open to everyone", source: EKSU },
  { id: "doaj", title: "Directory of Open Access Journals", summary: "Peer-reviewed journals in every field that you can read in full.", type: "Journals", href: "https://doaj.org/", access: FREE, source: LIBRARY },
  { id: "ajol", title: "African Journals Online", summary: "Research published in Africa. Good for local examples in a project or seminar paper.", type: "Journals", href: "https://www.ajol.info/", access: "Free account needed for some papers", source: LIBRARY },
  { id: "jstor", title: "JSTOR", summary: "Older and current papers across the humanities and social sciences.", type: "Journals", href: "https://www.jstor.org/", access: "Full access on the EKSU network only", faculties: ["arts", "social-sciences", "education", "law", "multidisciplinary-studies"], source: LIBRARY },
  { id: "plos", title: "PLOS", summary: "Open research in biology, medicine and the wider sciences.", type: "Journals", href: "https://plos.org/", access: FREE, faculties: ["life-sciences", "medicine", "pharmacy", "physical-sciences", "agricultural-sciences"], source: LIBRARY },
  { id: "hinari", title: "Hinari, by Research4Life", summary: "Health and biomedical journals from the World Health Organization's programme.", type: "Journals", href: "https://www.who.int/hinari", access: "Ask the library for the university's sign-in", faculties: ["medicine", "pharmacy", "life-sciences"], source: LIBRARY },
  { id: "agora", title: "AGORA, by Research4Life", summary: "Journals on agriculture, fisheries, food and nutrition.", type: "Journals", href: "https://www.fao.org/agora", access: "Ask the library for the university's sign-in", faculties: ["agricultural-sciences"], source: LIBRARY },
  { id: "bioline", title: "Bioline International", summary: "Open journals from developing countries on health, food and biodiversity.", type: "Journals", href: "https://www.bioline.org.br/journals", access: FREE, faculties: ["life-sciences", "agricultural-sciences", "medicine", "pharmacy"], source: LIBRARY },
  { id: "world-bank", title: "World Bank Open Knowledge", summary: "Reports and data on economies, education and development.", type: "Books", href: "https://openknowledge.worldbank.org/", access: FREE, faculties: ["social-sciences", "management-sciences", "multidisciplinary-studies", "education", "agricultural-sciences"], source: LIBRARY },
  { id: "nap", title: "National Academies Press", summary: "Science, engineering and medical books to read online.", type: "Books", href: "https://nap.nationalacademies.org/", access: "Free to read online", faculties: ["engineering", "medicine", "physical-sciences", "life-sciences"], source: LIBRARY },
  { id: "openstax", title: "OpenStax textbooks", summary: "Complete first and second year textbooks in maths, science, business and more, free to download.", type: "Books", href: "https://openstax.org/subjects", access: FREE, levels: [100, 200], source: "Openly licensed, from Rice University" },
  { id: "mit-ocw", title: "MIT OpenCourseWare", summary: "Lecture notes, problem sets and exams from real MIT courses.", type: "Courses", href: "https://ocw.mit.edu/", access: FREE, faculties: ["engineering", "physical-sciences", "life-sciences", "management-sciences", "social-sciences"], source: "Openly licensed, from MIT" },
  { id: "students-affairs", title: "Students' Affairs", summary: "The university office for accommodation, conduct and student services.", type: "Student service", href: "https://studentsaffairs.eksu.edu.ng/", access: "Open to everyone", source: EKSU },
  { id: "siwes", title: "SIWES unit", summary: "Industrial training: what is required and who to see.", type: "Student service", href: "https://eksu.edu.ng/siwes/", access: "Open to everyone", levels: [300, 400], source: EKSU },
  { id: "entrepreneurship", title: "Entrepreneurship Centre", summary: "The centre that runs entrepreneurship training at EKSU.", type: "Student service", href: "https://eksu.edu.ng/entrepreneurship-centre/", access: "Open to everyone", source: EKSU },
];

/** Confirmed tutorial sessions. Empty until MSSN EKSU publishes a timetable. */
export const tutorialSessions: TutorialSession[] = [];
