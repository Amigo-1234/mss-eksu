import type { AcademicLevel, Department, Faculty } from "@/types/content";

/**
 * Faculties and departments of Ekiti State University.
 * Source: eksu.edu.ng/details-of-admissions and the faculty websites, read on
 * 31 December 2026. The Students' Affairs unit or the faculty office should
 * confirm the list before launch, because programmes are still being added.
 */
export const ACADEMIC_SOURCE = "https://eksu.edu.ng/details-of-admissions/";

const slug = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
type Entry = string | [name: string, years: number];
const faculty = (name: string, shortName: string, host: string, years: number, departments: Entry[]): Faculty => ({
  id: slug(shortName), name, shortName, website: `https://${host}.eksu.edu.ng`,
  departments: departments.map((d): Department => {
    const [n, y] = typeof d === "string" ? [d, years] : d;
    return { id: slug(n), name: n, years: y };
  }),
});

export const faculties: Faculty[] = [
  faculty("Faculty of Agricultural Sciences", "Agricultural Sciences", "fagricsc", 5, ["Agricultural Economics and Extension Services", "Animal Science", "Crop, Horticulture and Landscape Design", "Soil Resources and Environmental Management", "Fisheries and Aquaculture Management", "Forest Resources and Wildlife Management", "Food Science and Nutrition"]),
  faculty("Faculty of Arts", "Arts", "arts", 4, ["English and Literary Studies", "French", "History and International Studies", "Linguistics and Nigerian Languages", "Philosophy", "Religious Studies", "Theatre and Media Arts"]),
  faculty("Faculty of Education", "Education", "feducation", 4, ["Adult Education and Community Development", "Arts and Language Education", "Educational Management", "Guidance and Counselling", "Human Kinetics and Health Education", "Science Education", "Social Science Education", "Vocational and Technical Education"]),
  faculty("Faculty of Engineering", "Engineering", "fengineenr", 5, ["Civil Engineering", "Computer Engineering", "Electrical and Electronic Engineering", "Mechanical Engineering", "Mechatronics Engineering"]),
  faculty("Faculty of Law", "Law", "faclaw", 5, ["Private and Property Law", "Public Law", "Jurisprudence and International Law", "Business and Industrial Law"]),
  faculty("Faculty of Life Sciences", "Life Sciences", "lifescience", 4, ["Biochemistry", "Microbiology", "Plant Science and Biotechnology", "Zoology and Environmental Biology"]),
  faculty("Faculty of Management Sciences", "Management Sciences", "fmanagemt", 4, ["Accounting", "Actuarial Science", "Business Administration", "Cooperative and Rural Development", "Entrepreneurship", "Finance", "Industrial Relations and Personnel Management", "Insurance", "Marketing"]),
  faculty("College of Medicine", "Medicine", "medicine", 4, ["Anatomy", "Medical Biochemistry", ["Medicine and Surgery", 6], ["Nursing Science", 5], "Physiology"]),
  faculty("Faculty of Multidisciplinary Studies", "Multidisciplinary Studies", "multidisciplinary", 4, ["Gender and Development Studies", "Mass Communication", "Peace and Security Studies"]),
  faculty("Faculty of Pharmacy", "Pharmacy", "pharmacy", 6, ["Clinical Pharmacy and Pharmacy Administration", "Pharmaceutical Chemistry", "Pharmaceutical Microbiology", "Pharmaceutics and Pharmaceutical Technology", "Pharmacognosy", "Pharmacology and Toxicology"]),
  faculty("Faculty of Physical Sciences", "Physical Sciences", "physicalscience", 4, ["Chemistry", "Computer Science", "Geology", "Geophysics", "Industrial Chemistry", "Mathematics", "Physics", ["Science Laboratory Technology", 5], "Statistics"]),
  faculty("Faculty of the Social Sciences", "Social Sciences", "fsocsc", 4, ["Economics", "Geography and Planning Science", "Political Science", "Psychology and Behavioural Studies", "Sociology", "Tourism and Hospitality Management"]),
];

const LEVELS: AcademicLevel[] = [100, 200, 300, 400, 500, 600];
export const levelsFor = (years: number) => LEVELS.slice(0, years);

export function findDepartment(facultyId?: string | null, departmentId?: string | null) {
  const faculty = faculties.find((f) => f.id === facultyId) ?? (departmentId ? faculties.find((f) => f.departments.some((d) => d.id === departmentId)) : undefined);
  return { faculty: faculty ?? null, department: faculty?.departments.find((d) => d.id === departmentId) ?? null };
}
