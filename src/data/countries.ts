export type Country = {
  /** ISO 3166-1 alpha-2 code, or "WW" for the worldwide fallback. */
  code: string;
  /** URL slug suffix, e.g. "usa" in /best-dating-sites-usa. Empty for worldwide. */
  slug: string;
  /** Public path for this country's landing page. */
  path: string;
  name: string;
  demonym: string;
  cities: string[];
  image: { src: string; alt: string };
  /** Ordered offer slugs for this country's ranking. */
  offerSlugs: string[];
  /** Country-specific outbound affiliate URLs, keyed by offer slug. */
  affiliateOverrides?: Record<string, string>;
  heroAccent: string;
  intro: string;
  rankingNote: string;
  seo: { title: string; description: string; keywords: string[] };
  faqs: { question: string; answer: string }[];
};

const REAL_SEX_CLUB_CANADA_LINK =
  "https://t.crdtg3.com/358917/10277/0?po=6456&aff_sub5=SF_006OG000004lmDN";

function countryFaqs(country: {
  name: string;
  demonym: string;
  cities: string[];
}): { question: string; answer: string }[] {
  const cityList = country.cities.slice(0, 3).join(", ");
  return [
    {
      question: `What is the best adult dating site in ${country.name}?`,
      answer: `RealSexClub leads our ${country.name} ranking for casual chemistry. NaughtyCharm and CheekyCrush suit a flirtier dating vibe, and FuckFinder is strongest for people nearby. Start with the top-ranked room and compare before you upgrade.`,
    },
    {
      question: `Can I use these sites from ${country.name}?`,
      answer: `Yes. Every platform ranked here accepts members from ${country.name}, with the strongest member density around ${cityList} and other large metro areas. You can filter by location after you join.`,
    },
    {
      question: "Is registration free?",
      answer:
        "Registration is free on most platforms ranked here. You can create a profile and browse before deciding. Premium plans typically unlock extra messaging, visibility, and filters.",
    },
    {
      question: "Are these sites 18+ only?",
      answer:
        "Yes. Every platform here is intended for adults aged 18 or older. Never send money, keep personal details private until you trust someone, and meet in a public place if you meet offline.",
    },
  ];
}

export const WORLDWIDE: Country = {
  code: "WW",
  image: { src: "/images/dating/country-worldwide.jpg", alt: "Evening city street where members meet worldwide" },
  slug: "",
  path: "/",
  name: "Worldwide",
  demonym: "worldwide",
  cities: [],
  offerSlugs: ["realsexclub", "naughtycharm", "cheekycrush", "dirtydating", "fuckfinder"],
  heroAccent: "the same thing tonight",
  intro:
    "Compare the best adult dating sites for discreet 18+ chat and casual connections. We rank worldwide platforms on chemistry, privacy, and how fast conversations actually start.",
  rankingNote: "Worldwide adult platforms — tap through when you are ready.",
  seo: {
    title: "Best Adult Dating Sites (2026)",
    description:
      "Compare the best adult dating sites for discreet connections, casual chat, and 18+ chemistry. See worldwide rankings updated for 2026.",
    keywords: ["best adult dating sites", "adult dating sites", "casual dating sites", "discreet dating", "18+ online dating", "adult chat"],
  },
  faqs: [
    {
      question: "What are the best adult dating sites in 2026?",
      answer:
        "Our rankings compare discreet adult dating sites for chat and casual chemistry worldwide. RealSexClub leads for direct intent; NaughtyCharm and CheekyCrush suit a flirty dating vibe; FuckFinder is strongest for local matches.",
    },
    {
      question: "Are these sites for adults only?",
      answer:
        "Yes. Every platform here is intended for people 18 years or older. Use real details, protect your privacy, and leave if something feels off.",
    },
    {
      question: "Can I join for free?",
      answer:
        "Most sites let you register and browse for free. Premium plans typically unlock extra messaging, visibility, and filters.",
    },
  ],
};

export const COUNTRIES: Country[] = [
  {
    code: "US",
  image: { src: "/images/dating/country-usa.jpg", alt: "Times Square in New York City at night" },
    slug: "usa",
    path: "/best-dating-sites-usa",
    name: "the USA",
    demonym: "US",
    cities: ["New York", "Los Angeles", "Chicago", "Houston", "Miami"],
    offerSlugs: ["fuckfinder", "realsexclub", "naughtycharm", "cheekycrush", "dirtydating"],
    heroAccent: "US nights",
    intro:
      "We compare adult dating sites USA singles actually use — private chat, casual chemistry, and location filters after you join. FuckFinder leads for local matches across the United States.",
    rankingNote: "Ranked for US members — local matches first.",
    seo: {
      title: "Best Adult Dating Sites in the USA (2026)",
      description:
        "Compare adult dating sites USA singles use for private chat and casual chemistry. Rankings and quick picks — start comparing today.",
      keywords: ["adult dating sites USA", "best dating sites USA", "US dating apps", "American singles dating", "casual dating USA"],
    },
    faqs: countryFaqs({ name: "the USA", demonym: "US", cities: ["New York", "Los Angeles", "Chicago"] }),
  },
  {
    code: "CA",
  image: { src: "/images/dating/country-canada.jpg", alt: "Toronto skyline with the CN Tower at sunset" },
    slug: "canada",
    path: "/best-dating-sites-canada",
    name: "Canada",
    demonym: "Canadian",
    cities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
    offerSlugs: ["realsexclub", "naughtycharm", "cheekycrush", "fuckfinder", "dirtydating"],
    affiliateOverrides: { realsexclub: REAL_SEX_CLUB_CANADA_LINK },
    heroAccent: "Canadian nights",
    intro:
      "Compare adult dating sites Canadian singles use for discreet chat and casual matches — from Toronto and Vancouver to Montreal and Calgary. RealSexClub leads our Canada ranking.",
    rankingNote: "Ranked for Canadian members — RealSexClub Canada campaign included.",
    seo: {
      title: "Best Adult Dating Sites in Canada (2026)",
      description:
        "Compare adult dating sites Canada singles use for discreet chat and casual matches. See 2026 rankings for Canadian members and join free.",
      keywords: ["adult dating sites Canada", "best dating sites Canada", "Canadian singles dating", "casual dating Canada", "adult chat Canada"],
    },
    faqs: countryFaqs({ name: "Canada", demonym: "Canadian", cities: ["Toronto", "Vancouver", "Montreal"] }),
  },
  {
    code: "GB",
  image: { src: "/images/dating/country-uk.jpg", alt: "London and the River Thames" },
    slug: "uk",
    path: "/best-dating-sites-uk",
    name: "the UK",
    demonym: "UK",
    cities: ["London", "Manchester", "Birmingham", "Glasgow", "Leeds"],
    offerSlugs: ["naughtycharm", "realsexclub", "cheekycrush", "dirtydating", "fuckfinder"],
    heroAccent: "UK nights",
    intro:
      "Compare adult dating sites UK singles use for private chat and casual chemistry — strongest around London, Manchester, Birmingham, and Glasgow. NaughtyCharm leads for a flirty dating vibe.",
    rankingNote: "Ranked for UK members — flirty dating first.",
    seo: {
      title: "Best Adult Dating Sites in the UK (2026)",
      description:
        "Compare adult dating sites UK singles use for discreet chat and casual connections. See 2026 rankings for UK members and join free.",
      keywords: ["adult dating sites UK", "best dating sites UK", "UK dating apps", "British singles dating", "casual dating UK"],
    },
    faqs: countryFaqs({ name: "the UK", demonym: "UK", cities: ["London", "Manchester", "Birmingham"] }),
  },
  {
    code: "AU",
  image: { src: "/images/dating/country-australia.jpg", alt: "Sydney Harbour with the Opera House" },
    slug: "australia",
    path: "/best-dating-sites-australia",
    name: "Australia",
    demonym: "Australian",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    offerSlugs: ["cheekycrush", "realsexclub", "naughtycharm", "fuckfinder", "dirtydating"],
    heroAccent: "Australian nights",
    intro:
      "Compare adult dating sites Australian singles use for chat and casual chemistry — strongest around Sydney, Melbourne, Brisbane, and Perth. CheekyCrush leads for chat-first connections.",
    rankingNote: "Ranked for Australian members — chat-first picks first.",
    seo: {
      title: "Best Adult Dating Sites in Australia (2026)",
      description:
        "Compare adult dating sites Australia singles use for discreet chat and casual connections. See 2026 rankings for Australian members and join free.",
      keywords: ["adult dating sites Australia", "best dating sites Australia", "Australian singles dating", "casual dating Australia"],
    },
    faqs: countryFaqs({ name: "Australia", demonym: "Australian", cities: ["Sydney", "Melbourne", "Brisbane"] }),
  },
  {
    code: "DE",
  image: { src: "/images/dating/country-germany.jpg", alt: "Brandenburg Gate in Berlin" },
    slug: "germany",
    path: "/best-dating-sites-germany",
    name: "Germany",
    demonym: "German",
    cities: ["Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt"],
    offerSlugs: ["realsexclub", "dirtydating", "naughtycharm", "cheekycrush", "fetishpartner"],
    heroAccent: "Germany",
    intro:
      "Compare adult dating sites Germany with active members in Berlin, Munich, Hamburg, and beyond — discreet signup, fast chat, and direct intent in English-friendly rooms.",
    rankingNote: "Ranked for German members — direct intent first.",
    seo: {
      title: "Best Adult Dating Sites in Germany (2026)",
      description:
        "Compare adult dating sites Germany with active members for chat and casual connections. See 2026 rankings and pick a platform.",
      keywords: ["adult dating sites Germany", "dating sites Germany", "German singles dating", "casual dating Germany"],
    },
    faqs: [
      {
        question: "Can I use these sites from Germany?",
        answer:
          "Yes. These are worldwide adult platforms with active German members. Member density is strongest in Berlin, Munich, Hamburg, and other larger cities.",
      },
      {
        question: "Are they available in German?",
        answer:
          "Interfaces vary by platform. Most let you browse and filter by location regardless of interface language. Start with RealSexClub or NaughtyCharm.",
      },
      {
        question: "Is it free to join?",
        answer:
          "Registration is usually free. Premium features such as extra messaging and profile boosts may require a paid plan.",
      },
      {
        question: "Are these sites 18+ only?",
        answer:
          "Yes. Every platform here is intended for adults aged 18 or older. Never send money and meet in a public place if you meet offline.",
      },
    ],
  },
];

export const ALL_COUNTRY_OPTIONS: Country[] = [WORLDWIDE, ...COUNTRIES];

export function countryByCode(code: string | null | undefined): Country {
  if (!code) return WORLDWIDE;
  const normalized = code.trim().toUpperCase();
  if (normalized === "UK") return COUNTRIES.find((c) => c.code === "GB") ?? WORLDWIDE;
  return COUNTRIES.find((c) => c.code === normalized) ?? WORLDWIDE;
}

export function countryBySlug(slug: string | null | undefined): Country | undefined {
  if (!slug) return undefined;
  return COUNTRIES.find((c) => c.slug === slug.toLowerCase());
}

export function isKnownCountryCode(code: string | null | undefined): boolean {
  if (!code) return false;
  const normalized = code.trim().toUpperCase();
  return normalized === "WW" || normalized === "UK" || COUNTRIES.some((c) => c.code === normalized);
}
