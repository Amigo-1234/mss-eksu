export interface Letter { char: string; name: string; sound: string; joins: boolean; sun: boolean }
const l = (char: string, name: string, sound: string, sun = false, joins = true): Letter => ({ char, name, sound, joins, sun });

/** The 28 letters in their usual order. Sounds are described for English and Yoruba speakers and need a teacher's ear to perfect. */
export const letters: Letter[] = [
  l("ا", "Alif", "a long a, as in father", false, false), l("ب", "Ba", "b"), l("ت", "Ta", "t, with the tongue on the teeth", true), l("ث", "Tha", "th, as in think", true),
  l("ج", "Jim", "j, as in jam"), l("ح", "Ha", "a strong h from the middle of the throat"), l("خ", "Kha", "a rough kh from the top of the throat"),
  l("د", "Dal", "d", true, false), l("ذ", "Dhal", "th, as in this", true, false), l("ر", "Ra", "a tapped r", true, false), l("ز", "Zay", "z", true, false),
  l("س", "Sin", "s", true), l("ش", "Shin", "sh, as in ship", true), l("ص", "Sad", "a heavy s", true), l("ض", "Dad", "a heavy d from the side of the tongue", true),
  l("ط", "Taa", "a heavy t", true), l("ظ", "Zaa", "a heavy th, as in this", true), l("ع", "Ayn", "a squeeze in the middle of the throat"), l("غ", "Ghayn", "a gargled gh"),
  l("ف", "Fa", "f"), l("ق", "Qaf", "a k from the back of the tongue"), l("ك", "Kaf", "k"), l("ل", "Lam", "l", true), l("م", "Mim", "m"), l("ن", "Nun", "n", true),
  l("ه", "Haa", "a light h, as in house"), l("و", "Waw", "w, or a long oo", false, false), l("ي", "Ya", "y, or a long ee"),
];
const J = "\u200d";
export const forms = (x: Letter) => [
  { label: "Alone", text: x.char }, { label: "Start", text: x.joins ? x.char + J : x.char }, { label: "Middle", text: x.joins ? J + x.char + J : J + x.char }, { label: "End", text: J + x.char },
];
export const vowels = [
  { mark: "بَ", name: "Fathah", reads: "ba", body: "A short stroke above. A short a." },
  { mark: "بِ", name: "Kasrah", reads: "bi", body: "A short stroke below. A short i." },
  { mark: "بُ", name: "Dammah", reads: "bu", body: "A small waw above. A short u." },
  { mark: "بْ", name: "Sukun", reads: "b", body: "A small circle above. No vowel." },
  { mark: "بّ", name: "Shaddah", reads: "bb", body: "A small w shape above. The letter is doubled." },
];
