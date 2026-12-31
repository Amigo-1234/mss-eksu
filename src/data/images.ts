import type { GalleryPhoto, ImageAsset } from "@/types/content";

const COMMONS = "https://commons.wikimedia.org/wiki/File:";
const CAMPUS = "EKSU campus";

/** Openly licensed photographs of well-known mosques. Stand-ins until MSSN EKSU supplies its own. */
const mosque = (id: string, album: "Makkah" | "Madinah" | "Muscat", width: number, height: number, alt: string, caption: string, credit: string, license: string, file: string): GalleryPhoto => ({
  id, album, takenOn: null, src: `/images/mosques/${id}.jpg`, width, height, alt, caption, credit, license, creditHref: COMMONS + file,
});
const BINI = "Francesco Bini";
const SA4 = "CC BY-SA 4.0";

const campusPhoto = (id: string, src: string, width: number, height: number, alt: string, caption: string, credit: string, file: string): GalleryPhoto => ({
  id, album: CAMPUS, takenOn: null, src: `/images/campus/${src}`, width, height, alt, caption, credit,
  creditHref: COMMONS + file, license: "CC BY-SA 4.0",
});

export const galleryPhotos: GalleryPhoto[] = [
  mosque("kaaba", "Makkah", 1920, 1440, "The Ka'bah in its black and gold cover, with worshippers walking around it on white marble", "The Ka'bah, Masjid al-Haram, Makkah.", "Richard Mortel", "CC BY 2.0", "The_Ka%27ba,_Great_Mosque_of_Mecca,_Saudi_Arabia_(4).jpg"),
  mosque("muscat-arcade", "Muscat", 1920, 2880, "A tall arcade of black and white striped arches, hung with a line of chandeliers", "An arcade in the Sultan Qaboos Grand Mosque, Muscat.", BINI, SA4, "Muscat,_moschea_del_sultano_qaboos,_interno,_grande_sala_di_preghiera_08.jpg"),
  mosque("nabawi-dusk", "Madinah", 1920, 1440, "Al-Masjid an-Nabawi at dusk, its minarets and green dome reflected in polished marble", "Al-Masjid an-Nabawi at dusk, Madinah.", "Wurzelgnohm", "CC0", "MasjidNabawi.jpg"),
  campusPhoto("gate", "eksu-main-gate.jpg", 1000, 689, "The main gate of Ekiti State University behind clipped hedges, with three flags flying", "The main gate, Ekiti State University.", "Jesu-loba", "Ekiti_state_University_gate,_Ado-ekiti2.jpg"),
  mosque("muscat-arches", "Muscat", 1920, 2880, "A minaret framed by a tall pale stone archway against a deep blue sky", "A minaret seen through the arches of the Sultan Qaboos Grand Mosque, Muscat.", BINI, SA4, "Muscat,_moschea_del_sultano_qaboos,_esterno_04.jpg"),
  mosque("haram-tawaf", "Makkah", 1920, 1280, "Thousands of worshippers circling the Ka'bah in the open courtyard of Masjid al-Haram", "Tawaf around the Ka'bah, Masjid al-Haram, Makkah.", "مريم محمد الغلبان", "CC0", "Masjid_al-Haram_2022.jpg"),
  mosque("quba-mosque", "Madinah", 1920, 1440, "The white domes and four minarets of Masjid Quba under a clear blue sky", "Masjid Quba, Madinah.", "Kaliper1", SA4, "Quba_Mosque_from_Afar_(2024).jpg"),
  mosque("muscat-prayer-hall", "Muscat", 1920, 1486, "A vast prayer hall with a great chandelier hanging beneath a patterned dome", "The main prayer hall, Sultan Qaboos Grand Mosque, Muscat.", BINI, SA4, "Muscat,_moschea_del_sultano_qaboos,_interno,_grande_sala_di_preghiera_01.jpg"),
  campusPhoto("library", "eksu-library.jpg", 960, 720, "The university library, a three-storey building with blue windows, seen from its paved drive", "The university library.", "Omolarabasirat", "Ifedayo_Oladapo_University_Library,_Ekiti_State_University.jpg"),
  mosque("quba-congregation", "Madinah", 1920, 1440, "Worshippers standing, bowing and sitting on carpets in the arcaded courtyard of a mosque", "Worshippers inside Masjid Quba, Madinah.", "Kaliper1", SA4, "Quba_Mosque_Center.jpg"),
  mosque("kiswah", "Makkah", 1920, 1440, "Gold Arabic calligraphy embroidered on the black cloth of the Ka'bah", "Calligraphy on the Kiswah, the cover of the Ka'bah.", "King Eliot", SA4, "Calligraphy_on_Cover_of_Kaba.jpg"),
  campusPhoto("building", "eksu-academic-building.jpg", 1040, 780, "A four-storey campus building with blue glass and brown columns", "On campus at Ekiti State University.", "Omolarabasirat", "Ekiti_State_University_Senate_Building.jpg"),
  mosque("muscat-colonnade", "Muscat", 1920, 1280, "A carpeted colonnade with dark marble columns, striped arches and chandeliers", "The colonnade, Sultan Qaboos Grand Mosque, Muscat.", BINI, SA4, "Muscat,_moschea_del_sultano_qaboos,_interno,_grande_sala_di_preghiera_07.jpg"),
];

const byId = (id: string): GalleryPhoto => {
  const found = galleryPhotos.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown photo: ${id}`);
  return found;
};
export const photos = {
  hero: byId("muscat-arches"),
  banner: byId("haram-tawaf"),
  arcade: byId("muscat-arcade"),
  congregation: byId("quba-congregation"),
};
export const campus: Record<"gate" | "building" | "library", ImageAsset> = { gate: byId("gate"), building: byId("building"), library: byId("library") };
