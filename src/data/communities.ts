import type { Community } from "@/types/content";
import { faculties } from "./faculties";

/**
 * Representatives and group links, by faculty and department.
 *
 * Empty on purpose: MSSN EKSU has not yet supplied approved contacts. Add an
 * entry only when the person has agreed to be listed. Never copy a link from
 * another university's page.
 */
export const communities: Community[] = [];

export const communityFor = (facultyId: string, departmentId?: string | null) => {
  const all = communities.filter((c) => c.facultyId === facultyId && (!c.departmentId || c.departmentId === departmentId));
  return { representatives: all.flatMap((c) => c.representatives), links: all.flatMap((c) => c.links) };
};
export const departmentCount = faculties.reduce((n, f) => n + f.departments.length, 0);
