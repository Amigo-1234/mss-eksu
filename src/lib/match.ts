/** Folds case, accents, apostrophes and doubled vowels, so "quran", "Qur'an" and "faatiha" all match. */
export const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’‘`ʿʾ]/g, "").replace(/&/g, " and ").replace(/([aeiou])\1+/g, "$1").replace(/[^a-z0-9]+/g, " ").trim();

/** 0 means no match. Every typed word has to start a word somewhere. */
export function score(query: string[], title: string, rest: string) {
  let total = 0;
  const t = title.split(" ");
  const r = rest.split(" ");
  for (const q of query) {
    if (t.includes(q)) total += 12;
    else if (t.some((w) => w.startsWith(q))) total += 8;
    else if (r.includes(q)) total += 5;
    else if (r.some((w) => w.startsWith(q))) total += 3;
    else return 0;
  }
  if (title === query.join(" ")) total += 20;
  else if (title.startsWith(query.join(" "))) total += 6;
  return total;
}
export const matches = (query: string, ...fields: (string | undefined)[]) => {
  const q = fold(query);
  return !q || score(q.split(" "), "", fold(fields.filter(Boolean).join(" "))) > 0;
};
