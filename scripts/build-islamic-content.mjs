/**
 * Builds src/data/generated/* from published sources.
 *
 * Arabic is never typed by hand in this project. Every passage is cut verbatim
 * out of a source dataset by this script, so it can be re-run and audited.
 *
 *   node scripts/build-islamic-content.mjs [cacheDir]
 *
 * Sources
 *   Qur'an Arabic   Tanzil Uthmani text, via api.alquran.cloud (quran-uthmani)
 *   Translation     M. M. Pickthall, 1930 (public domain), same API (en.pickthall)
 *   Hadith          fawazahmed0/hadith-api (Arabic + published English editions)
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const CACHE = process.argv[2] ?? ".cache/islamic-content";
const OUT = "src/data/generated";
await mkdir(CACHE, { recursive: true });
await mkdir(`${OUT}/quran`, { recursive: true });

async function load(file, url) {
  const p = path.join(CACHE, file);
  try {
    return JSON.parse(await readFile(p, "utf8"));
  } catch {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    const text = await res.text();
    await writeFile(p, text);
    return JSON.parse(text);
  }
}

const HADITH = "https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions";
const books = {
  bukhari: "Sahih al-Bukhari",
  abudawud: "Sunan Abi Dawud",
  tirmidhi: "Jami` at-Tirmidhi",
  ibnmajah: "Sunan Ibn Majah",
};

const [ar, en] = await Promise.all([
  load("ar.json", "https://api.alquran.cloud/v1/quran/quran-uthmani"),
  load("en.json", "https://api.alquran.cloud/v1/quran/en.pickthall"),
]);
const hadith = {};
await Promise.all(
  Object.keys(books).map(async (b) => {
    const [a, e] = await Promise.all([
      load(`ara-${b}.json`, `${HADITH}/ara-${b}.min.json`),
      load(`eng-${b}.json`, `${HADITH}/eng-${b}.min.json`),
    ]);
    const index = (d) => new Map(d.hadiths.map((h) => [h.hadithnumber, h]));
    hadith[b] = { ar: index(a), en: index(e) };
  }),
);

/* ---------------------------------------------------------------- Qur'an */
const clean = (s) => s.replace(/\ufeff/g, "").replace(/[\u200e\u200f]/g, "").replace(/\s+/g, " ").trim();
const surahs = ar.data.surahs.map((s, i) => ({
  number: s.number,
  arabicName: clean(s.name).replace(/^سُورَةُ\s*/, ""),
  name: s.englishName,
  meaning: s.englishNameTranslation,
  revelation: s.revelationType === "Meccan" ? "Makkan" : "Madinan",
  firstAyah: s.ayahs[0].number,
  ayahs: s.ayahs.map((a, j) => {
    let text = clean(a.text);
    // The dataset prefixes the basmalah to ayah 1; the reader prints it separately.
    if (j === 0 && s.number !== 1 && s.number !== 9) text = text.split(" ").slice(4).join(" ");
    return { n: a.numberInSurah, ar: text, en: clean(en.data.surahs[i].ayahs[j].text) };
  }),
}));
const total = surahs.reduce((n, s) => n + s.ayahs.length, 0);
if (surahs.length !== 114 || total !== 6236) throw new Error(`Unexpected Qur'an size ${total}`);

await writeFile(
  `${OUT}/surah-index.json`,
  JSON.stringify(surahs.map(({ ayahs, ...s }) => ({ ...s, count: ayahs.length })), null, 1),
);
await Promise.all(surahs.map((s) => writeFile(`${OUT}/quran/${s.number}.json`, JSON.stringify(s))));

const ayah = (s, from, to = from) => {
  const list = surahs[s - 1].ayahs.slice(from - 1, to);
  return {
    kind: "quran",
    arabic: list.map((a) => a.ar).join(" ۝ "),
    translation: list.map((a) => a.en).join(" "),
    reference: `Qur'an ${s}:${from}${to !== from ? `–${to}` : ""}`,
    source: `Surah ${surahs[s - 1].name}`,
    translator: "M. M. Pickthall",
    href: `/resources/quran/${s}#ayah-${from}`,
  };
};

/* ---------------------------------------------------------------- Hadith */
// NFC only reorders combining marks into canonical order; the text is unchanged.
const between = (rawText, rawFrom, rawTo, label) => {
  const [text, from, to] = [rawText, rawFrom, rawTo].map((s) => s?.normalize("NFC"));
  const a = text.indexOf(from);
  if (a < 0) throw new Error(`start not found: ${label}`);
  const b = to ? text.indexOf(to, a) : text.length;
  if (b < 0) throw new Error(`end not found: ${label}`);
  return text.slice(a, b + (to ? to.length : 0));
};
const h = (book, number, [aFrom, aTo], [eFrom, eTo]) => {
  const label = `${book} ${number}`;
  const A = clean(hadith[book].ar.get(number).text);
  const E = hadith[book].en.get(number).text.replace(/\s+/g, " ").trim();
  return {
    kind: "hadith",
    arabic: between(A, aFrom, aTo, `${label} ar`),
    translation: between(E, eFrom, eTo, `${label} en`).replace(/ \([^)]*[āīū][^)]*\)/g, ""),
    reference: `${books[book]} ${number}`,
    source: books[book],
    translator: "Published English edition",
    href: `https://sunnah.com/${book}:${number}`,
  };
};

/* -------------------------------------------------------- Daily reminders */
const reminders = [
  ayah(49, 10), ayah(39, 53), ayah(2, 152),
  h("bukhari", 13, ["لا يُؤْمِنُ", "لِنَفْسِهِ"], ["None of you", "for himself"]),
  ayah(2, 153), ayah(94, 5, 6),
  h("bukhari", 5027, ["خَيْرُكُمْ", "وَعَلَّمَهُ"], ["The best among", "teach it"]),
  ayah(29, 69), ayah(16, 90),
  h("bukhari", 6011, ["تَرَى الْمُؤْمِنِينَ", "وَالْحُمَّى"], ["You see the", "fever with it"]),
  ayah(14, 7), ayah(31, 17),
  h("tirmidhi", 1987, ["اتَّقِ اللَّهَ", "بِخُلُقٍ حَسَنٍ"], ["Have Taqwa", "good behavior"]),
  ayah(2, 186), ayah(31, 18),
  h("bukhari", 6465, ["أَدْوَمُهَا", "وَإِنْ قَلَّ"], ["The most regular", "may be few"]),
].map((r, i) => ({ id: `r${i + 1}`, ...r }));

/* ----------------------------------------------------------------- Adhkar */
const item = (id, title, repeat, data, note) => ({ id, title, repeat, note, ...data });
const kursi = item("kursi", "Ayat al-Kursi", 1, ayah(2, 255));
const quls = (r = 3) => [
  item("ikhlas", "Surah al-Ikhlas", r, ayah(112, 1, 4), "Sunan Abi Dawud 5082"),
  item("falaq", "Surah al-Falaq", r, ayah(113, 1, 5), "Sunan Abi Dawud 5082"),
  item("nas", "Surah an-Nas", r, ayah(114, 1, 6), "Sunan Abi Dawud 5082"),
];
const shared = () => [
  item("sayyid", "The chief of supplications for forgiveness", 1,
    h("tirmidhi", 3393, ["اللَّهُمَّ أَنْتَ رَبِّي", "إِلاَّ أَنْتَ ."], ["O Allah, You are my Lord", "except You ("])),
  item("afiyah", "Asking for well-being", 1,
    h("ibnmajah", 3871, ["اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ", "مِنْ تَحْتِي"], ["O Allah, I ask You for forgiveness", "beneath me"])),
  item("alim", "Seeking refuge from the evil of the self", 1,
    h("tirmidhi", 3392, ["اللَّهُمَّ عَالِمَ", "وَشِرْكِهِ"], ["O Allah Knower", "his Shirk"])),
  item("bismillah", "In the name of Allah, with whose name nothing can harm", 3,
    h("abudawud", 5088, ["بِسْمِ اللَّهِ", "السَّمِيعُ الْعَلِيمُ"], ["In the name of Allah", "the Knower"])),
];
const adhkar = {
  morning: [
    kursi, ...quls(),
    item("asbahna", "On reaching the morning", 1,
      h("tirmidhi", 3391, ["اللَّهُمَّ بِكَ أَصْبَحْنَا", "الْمَصِيرُ"], ["O Allah, by You we enter the morning", "the Return"])),
    ...shared(),
    item("ilm", "After Fajr: beneficial knowledge", 1,
      h("ibnmajah", 925, ["اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا", "مُتَقَبَّلاً"], ["O Allah, I ask You for beneficial", "acceptable deeds"])),
  ],
  evening: [
    kursi, ...quls(),
    item("amsayna", "On reaching the evening", 1,
      h("tirmidhi", 3391, ["اللَّهُمَّ بِكَ أَمْسَيْنَا", "النُّشُورُ"], ["O Allah, by You we enter the evening", "the Resurrection"])),
    ...shared(),
  ],
};
for (const list of Object.values(adhkar))
  for (const d of list) {
    d.translation = d.translation
      .replace(/\s*\($/, "")
      // Typo in the digitised edition of Tirmidhi 3391: "be You we live".
      .replace("and be You we live", "and by You we live");
    d.arabic = d.arabic.replace(/\s*\.$/, "");
  }

/* ------------------------------------------------------------------ Duas */
const duas = [
  item("knowledge", "For knowledge", 1, ayah(20, 114)),
  item("dunya", "For good in this world and the next", 1, ayah(2, 201)),
  item("ease", "For ease and clear speech", 1, ayah(20, 25, 28)),
  item("steadfast", "For steadfastness of heart", 1, ayah(3, 8)),
  item("parents", "For parents", 1, ayah(17, 24)),
  item("prayer", "For constancy in prayer", 1, ayah(14, 40, 41)),
  item("gratitude", "For gratitude", 1, ayah(27, 19)),
  item("adam", "For forgiveness", 1, ayah(7, 23)),
  item("distress", "In distress", 1, ayah(21, 87)),
  item("muadh", "After every prayer", 1,
    h("abudawud", 1522, ["اللَّهُمَّ أَعِنِّي", "عِبَادَتِكَ"], ["O Allah, help me", "worshipping You well"])),
];

const brotherhood = ayah(49, 10);
const collections = {
  reminders, adhkar, duas,
  givingVerse: ayah(2, 261),
  basmalah: surahs[0].ayahs[0].ar,
  heroVerse: {
    arabic: brotherhood.arabic.split(" ").slice(0, 3).join(" "),
    translation: "The believers are naught else than brothers.",
    reference: "Qur'an 49:10",
  },
  memoryLane: { firstAyahGlobal: surahs[30].firstAyah + 12, verses: surahs[30].ayahs.slice(12, 19) },
};
if (!brotherhood.translation.startsWith(collections.heroVerse.translation)) throw new Error("hero verse drifted");
await writeFile(`${OUT}/collections.json`, JSON.stringify(collections, null, 1));
console.log("surahs", surahs.length, "ayahs", total, "reminders", reminders.length, "adhkar", adhkar.morning.length, adhkar.evening.length, "duas", duas.length);
