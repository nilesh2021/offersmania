import type { TrackingCountry } from "@/data/offers";

export type Country = {
  code: string;
  slug: string;
  path: string;
  name: string;
  demonym: string;
  cities: string[];
  image: { src: string; alt: string };
  hreflang: string;
  trackingCountry: TrackingCountry;
  offerSlugs: string[];
  heroAccent: string;
  intro: string;
  rankingNote: string;
  seo: { title: string; description: string; keywords: string[] };
  faqs: { question: string; answer: string }[];
};

function faqsFor(country: { name: string; cities: string[] }): { question: string; answer: string }[] {
  const metro = country.cities.slice(0, 3).join(", ");
  return [
    {
      question: `Which adult dating platforms do you link to for ${country.name}?`,
      answer: `This page highlights a short list of independent affiliate offers—typically FuckFinder, RealSexClub, and SingleFlirt, with Fremdgehen69 featured on our Germany page. Pick one, sign up free, and use location filters after you join.`,
    },
    {
      question: `Can I join from ${country.name}?`,
      answer: `Yes, if you are 18 or older. Member activity is usually strongest around ${metro || "major cities"}, but these are online platforms—you browse and chat from wherever you are.`,
    },
    {
      question: "Is signup really free?",
      answer:
        "The offers we link to are generally free to register. Optional paid upgrades may unlock more messaging or visibility; read each platform’s terms before you pay.",
    },
    {
      question: "How does OffersMania make money?",
      answer:
        "We earn affiliate commissions when you click out through our /go links. That does not change your price, but it does mean we are not a neutral lab test—compare options and use common sense online.",
    },
  ];
}

export const WORLDWIDE: Country = {
  code: "WW",
  hreflang: "en",
  image: { src: "/images/dating/country-worldwide.jpg", alt: "Evening city street where members meet worldwide" },
  slug: "",
  path: "/",
  name: "Worldwide",
  demonym: "worldwide",
  cities: [],
  trackingCountry: "worldwide",
  offerSlugs: ["fuckfinder", "realsexclub", "singleflirt"],
  heroAccent: "adult chat without the performance",
  intro:
    "OffersMania lists a small set of CrakRevenue affiliate offers for adults who want discreet chat and casual dating online. This homepage is the same for every visitor—pick a platform, tap through, and join free if you are 18+.",
  rankingNote: "Worldwide shortlist — affiliate links via /go tracking.",
  seo: {
    title: "Best Adult Dating Sites — Free Signup & Discreet Chat",
    description:
      "Compare adult dating sites with free signup, private chat, and location filters. Worldwide shortlist from OffersMania — 18+ only.",
    keywords: [
      "best adult dating sites",
      "adult dating sites",
      "free online dating",
      "casual dating sites",
      "discreet dating",
      "18+ online dating",
    ],
  },
  faqs: [
    {
      question: "What is OffersMania?",
      answer:
        "An 18+ comparison site. We do not run a dating app—we explain a few affiliate platforms, link through /go for tracking, and point you to country pages when you want geo-focused copy.",
    },
    {
      question: "Are these listings dating apps we operate?",
      answer:
        "No. Each button sends you to an independent advertiser. Read their privacy policy and community rules on their site before you share photos or personal data.",
    },
    {
      question: "Why are there only a few names on the homepage?",
      answer:
        "We keep the shortlist tight on purpose: FuckFinder, RealSexClub, and SingleFlirt for most visitors, plus dedicated blocks for ManFinder and Germany-only Fremdgehen69.",
    },
  ],
};

export const COUNTRIES: Country[] = [
  {
    code: "US",
    hreflang: "en-US",
    image: { src: "/images/dating/country-usa.jpg", alt: "Times Square in New York City at night" },
    slug: "usa",
    path: "/best-dating-sites-usa",
    name: "the USA",
    demonym: "US",
    cities: ["New York", "Los Angeles", "Chicago", "Houston", "Miami"],
    trackingCountry: "usa",
    offerSlugs: ["fuckfinder", "realsexclub", "singleflirt"],
    heroAccent: "US nights",
    intro:
      "Looking for adult dating sites that accept US members? We link to three general platforms we promote in the United States—location filters, private chat, and free signup.",
    rankingNote: "US tracking links — FuckFinder is listed first on this page.",
    seo: {
      title: "Best Adult Dating Sites in the USA",
      description:
        "Adult dating sites for US members: compare FuckFinder, RealSexClub, and SingleFlirt with free signup. 18+ affiliate picks from OffersMania.",
      keywords: ["adult dating sites USA", "best dating sites USA", "US casual dating", "American singles dating"],
    },
    faqs: faqsFor({ name: "the USA", cities: ["New York", "Los Angeles", "Chicago"] }),
  },
  {
    code: "CA",
    hreflang: "en-CA",
    image: { src: "/images/dating/country-canada.jpg", alt: "Toronto skyline with the CN Tower at sunset" },
    slug: "canada",
    path: "/best-dating-sites-canada",
    name: "Canada",
    demonym: "Canadian",
    cities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa"],
    trackingCountry: "canada",
    offerSlugs: ["fuckfinder", "realsexclub", "singleflirt"],
    heroAccent: "Canadian nights",
    intro:
      "Canadian adults can tap through the same three affiliate platforms we promote elsewhere—discreet signup, chat, and location tools after you register.",
    rankingNote: "Canada page — RealSexClub sits in the middle of our trio here.",
    seo: {
      title: "Best Adult Dating Sites in Canada",
      description:
        "Compare adult dating sites for Canadian members. FuckFinder, RealSexClub, and SingleFlirt with free registration — 18+ only.",
      keywords: ["adult dating sites Canada", "best dating sites Canada", "Canadian casual dating"],
    },
    faqs: faqsFor({ name: "Canada", cities: ["Toronto", "Vancouver", "Montreal"] }),
  },
  {
    code: "GB",
    hreflang: "en-GB",
    image: { src: "/images/dating/country-uk.jpg", alt: "London and the River Thames" },
    slug: "uk",
    path: "/best-dating-sites-uk",
    name: "the UK",
    demonym: "UK",
    cities: ["London", "Manchester", "Birmingham", "Glasgow", "Leeds"],
    trackingCountry: "uk",
    offerSlugs: ["fuckfinder", "realsexclub", "singleflirt"],
    heroAccent: "UK nights",
    intro:
      "UK visitors get the same three-offer shortlist with tracking set to the United Kingdom—useful if you want copy that mentions British cities without hunting for a separate product.",
    rankingNote: "UK members — chat-first SingleFlirt rounds out the list.",
    seo: {
      title: "Best Adult Dating Sites in the UK",
      description:
        "Adult dating comparison for UK members. Free signup links to FuckFinder, RealSexClub, and SingleFlirt — discreet 18+ chat.",
      keywords: ["adult dating sites UK", "best dating sites UK", "British casual dating"],
    },
    faqs: faqsFor({ name: "the UK", cities: ["London", "Manchester", "Birmingham"] }),
  },
  {
    code: "AU",
    hreflang: "en-AU",
    image: { src: "/images/dating/country-australia.jpg", alt: "Sydney Harbour with the Opera House" },
    slug: "australia",
    path: "/best-dating-sites-australia",
    name: "Australia",
    demonym: "Australian",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    trackingCountry: "australia",
    // TODO: double-check Australia offer availability in CrakRevenue
    offerSlugs: ["fuckfinder", "realsexclub", "singleflirt"],
    heroAccent: "Australian nights",
    intro:
      "Australian adults see the same promoted platforms as our other English country pages. Confirm geo and language settings inside each site after you join.",
    rankingNote: "Australia tracking — verify advertiser geo rules in your dashboard.",
    seo: {
      title: "Best Adult Dating Sites in Australia",
      description:
        "Compare adult dating affiliate offers for Australian members. FuckFinder, RealSexClub, and SingleFlirt — 18+ signup links.",
      keywords: ["adult dating sites Australia", "best dating sites Australia", "Australian casual dating"],
    },
    faqs: faqsFor({ name: "Australia", cities: ["Sydney", "Melbourne", "Brisbane"] }),
  },
  {
    code: "DE",
    hreflang: "en-DE",
    image: { src: "/images/dating/country-germany.jpg", alt: "Brandenburg Gate in Berlin" },
    slug: "germany",
    path: "/best-dating-sites-germany",
    name: "Germany",
    demonym: "German",
    cities: ["Berlin", "Munich", "Hamburg", "Cologne", "Frankfurt"],
    trackingCountry: "germany",
    offerSlugs: ["fremdgehen69", "fuckfinder", "realsexclub"],
    heroAccent: "Germany",
    intro:
      "Germany is the only country where we lead with Fremdgehen69, a German-focused affiliate offer, followed by FuckFinder and RealSexClub for broader adult dating.",
    rankingNote: "Germany — Fremdgehen69 first; ManFinder block below the main list.",
    seo: {
      title: "Best Adult Dating Sites in Germany",
      description:
        "Adult dating in Germany: Fremdgehen69 plus FuckFinder and RealSexClub. English-language guide with German tracking links — 18+.",
      keywords: ["adult dating sites Germany", "dating sites Germany", "German casual dating", "Fremdgehen69"],
    },
    faqs: [
      {
        question: "Why is Fremdgehen69 first on the Germany page?",
        answer:
          "It is the only offer in our catalog limited to Germany in tracking data. We still list general platforms underneath for adults who want a wider pool.",
      },
      {
        question: "Do I need to speak German?",
        answer:
          "Interfaces vary. Many members use English; you can usually filter by city. Read each site’s language options after signup.",
      },
      {
        question: "Is signup free?",
        answer:
          "Registration is typically free; paid features are optional. Never send money to someone you only met online.",
      },
      {
        question: "Are these offers 18+ only?",
        answer: "Yes. Leave immediately if a profile looks underage or asks for payment upfront.",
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