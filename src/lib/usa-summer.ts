import type { Locale } from "./i18n";

/**
 * Copy of the USA Summer Experience page: the client's English text (no programme or
 * sponsor names), translated to French and Arabic.
 */
const en = {
  metaTitle: "USA Summer Experience",
  metaDescription: "Guidance for Algerian students interested in summer exchange programmes in the USA. Independent consultancy.",
  hero: {
    label: "USA Summer Experience",
    title: ["Spend your summer", "in the USA."],
    lead: "Every summer, international students live, work and discover American culture through official exchange programmes. Go4Visa guides you step by step: choosing the right opportunity, preparing your profile and documents, and getting ready for your interviews.",
    primary: "Book a consultation",
    secondary: "See the summer",
    scroll: "Scroll",
  },
  gallery: {
    label: "Summer in the USA, in pictures",
  },
  cta: {
    title: "Book a consultation to find out if you are eligible.",
    button: "Book a consultation",
    disclaimer: "Go4Visa is an independent consultancy. Acceptance and visas are decided only by the programme organisations and the U.S. Embassy.",
  },
  credits: "Photos",
};

export type UsaSummerDict = typeof en;

const fr: UsaSummerDict = {
  metaTitle: "Été aux USA",
  metaDescription:
    "Accompagnement des étudiants algériens intéressés par les programmes d'échange d'été aux États-Unis. Cabinet de conseil indépendant.",
  hero: {
    label: "Été aux USA",
    title: ["Passez votre été", "aux États-Unis."],
    lead: "Chaque été, des étudiants du monde entier vivent, travaillent et découvrent la culture américaine grâce à des programmes d'échange officiels. Go4Visa vous accompagne pas à pas : choisir la bonne opportunité, préparer votre profil et vos documents, et vous préparer à vos entretiens.",
    primary: "Réserver une consultation",
    secondary: "Voir l'été",
    scroll: "Défiler",
  },
  gallery: {
    label: "L'été aux États-Unis en images",
  },
  cta: {
    title: "Réservez une consultation pour savoir si vous êtes éligible.",
    button: "Réserver une consultation",
    disclaimer:
      "Go4Visa est un cabinet de conseil indépendant. L'acceptation et les visas sont décidés uniquement par les organismes des programmes et l'ambassade des États-Unis.",
  },
  credits: "Photos",
};

const ar: UsaSummerDict = {
  metaTitle: "صيف في أمريكا",
  metaDescription: "مرافقة الطلبة الجزائريين المهتمين ببرامج التبادل الصيفية في الولايات المتحدة. مكتب استشارات مستقل.",
  hero: {
    label: "صيف في أمريكا",
    title: ["اقضِ صيفك", "في الولايات المتحدة."],
    lead: "كل صيف، يعيش طلبة من مختلف أنحاء العالم ويعملون ويكتشفون الثقافة الأمريكية من خلال برامج تبادل رسمية. ترافقك Go4Visa خطوة بخطوة: اختيار الفرصة المناسبة، وتحضير ملفك ووثائقك، والاستعداد لمقابلاتك.",
    primary: "احجز استشارة",
    secondary: "اكتشف الصيف",
    scroll: "مرّر",
  },
  gallery: {
    label: "الصيف في أمريكا بالصور",
  },
  cta: {
    title: "احجز استشارة لمعرفة ما إذا كنت مؤهلًا.",
    button: "احجز استشارة",
    disclaimer: "Go4Visa مكتب استشارات مستقل. القبول والتأشيرات تقررها حصريًا الهيئات المنظِّمة للبرامج وسفارة الولايات المتحدة.",
  },
  credits: "الصور",
};

const dicts: Record<Locale, UsaSummerDict> = { en, fr, ar };

export function getUsaSummerDict(lang: Locale) {
  return dicts[lang];
}
