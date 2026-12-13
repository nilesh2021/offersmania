import type { Metadata } from "next";

import { ALL_COUNTRY_OPTIONS, COUNTRIES, WORLDWIDE } from "@/data/countries";
import { SITE_URL } from "@/lib/site";

export { SITE_URL };

type DatingSeoEntry = {
  title: string;
  description: string;
  keywords: string[];
  sitemapPriority: number;
};

const nicheSeo: Record<string, DatingSeoEntry> = {
  "/casual-dating-sites": {
    title: "Best Casual Dating Sites",
    description: "Compare casual dating sites for flirty chat and no-strings adult connections. Worldwide 18+ platforms — see rankings and join free.",
    keywords: ["casual dating sites", "casual adult dating", "no strings dating", "adult hookup sites", "flirty chat"],
    sitemapPriority: 0.7,
  },
  "/local-dating-sites": {
    title: "Best Local Dating Sites",
    description: "Meet singles near you on the best local dating sites for adults. Location-first platforms ranked for chemistry tonight — compare picks.",
    keywords: ["local dating sites", "meet singles near me", "location based dating", "adult dating nearby"],
    sitemapPriority: 0.7,
  },
  "/tinder-alternatives": {
    title: "Best Tinder Alternatives for Adult Dating",
    description: "Skip the swipe stack. Compare Tinder alternatives built for adult dating, private chat, and clear intent — compare picks on OffersMania.",
    keywords: ["Tinder alternatives", "adult dating apps", "swipe free dating", "dating apps like Tinder"],
    sitemapPriority: 0.7,
  },
  "/mature-dating-sites": {
    title: "Best Mature Dating Sites",
    description: "Compare mature dating sites for adults 40+ who want chemistry and companionship. Discreet platforms ranked — see who fits your pace.",
    keywords: ["mature dating sites", "dating over 40", "adult singles 40+", "mature adult dating"],
    sitemapPriority: 0.7,
  },
  "/senior-dating-sites": {
    title: "Best Senior Dating Sites",
    description: "Compare senior dating sites for adults 50+ seeking companionship or chemistry. Discreet platforms — compare affiliate offers we link to.",
    keywords: ["senior dating sites", "dating over 50", "companionship for seniors", "older adult dating"],
    sitemapPriority: 0.7,
  },
  "/bbw-dating-sites": {
    title: "Best BBW Dating Sites",
    description: "Compare BBW dating sites and body-positive adult platforms with large member pools. Plus-size friendly rankings — see top picks.",
    keywords: ["BBW dating sites", "plus size dating", "body positive dating", "BBW singles"],
    sitemapPriority: 0.7,
  },
  "/christian-dating-sites": {
    title: "Best Christian Dating Sites",
    description: "Compare Christian dating sites and values-first platforms for faith-minded adults. Conversation-first options ranked — honest comparison copy only.",
    keywords: ["Christian dating sites", "faith based dating", "values first dating", "Christian singles"],
    sitemapPriority: 0.7,
  },
  "/serious-relationship-dating-sites": {
    title: "Best Serious Dating Sites",
    description: "Compare serious dating sites for adults who want chemistry that could last. Relationship-focused platforms ranked — start comparing.",
    keywords: ["serious dating sites", "relationship focused dating", "long term dating", "adult relationship sites"],
    sitemapPriority: 0.7,
  },
  "/gaybloom": {
    title: "Best LGBTQ+ Dating for Men",
    description: "Compare adult dating platforms for men in the LGBTQ+ community. Chat-first general platforms ranked — see picks and join free.",
    keywords: ["LGBTQ dating for men", "gay dating apps", "gay dating sites", "gay chat dating"],
    sitemapPriority: 0.7,
  },
  "/realsexclub-canada": {
    title: "RealSexClub Canada Review",
    description: "RealSexClub Canada review: adult dating, discreet chat, and casual matches for Canadian singles. Features, signup, and how it compares.",
    keywords: ["RealSexClub Canada", "Canada adult dating", "casual dating Canada", "adult chat Canada"],
    sitemapPriority: 0.7,
  },
};

const countrySeo: Record<string, DatingSeoEntry> = Object.fromEntries(
  COUNTRIES.map((country) => [
    country.path,
    { title: country.seo.title, description: country.seo.description, keywords: country.seo.keywords, sitemapPriority: 0.8 },
  ]),
);

export const datingSeoByPath: Record<string, DatingSeoEntry> = {
  "/": { title: WORLDWIDE.seo.title, description: WORLDWIDE.seo.description, keywords: WORLDWIDE.seo.keywords, sitemapPriority: 1 },
  ...countrySeo,
  ...nicheSeo,
};

export const DATING_SITEMAP_PATHS = Object.keys(datingSeoByPath);

/**
 * SEO targeting model:
 * - "/" is the primary landing page. It targets the generic head terms
 *   ("best adult dating sites", "free online dating") and, because search
 *   crawlers and USA visitors land here without a country URL, it is also
 *   the USA-facing homepage. It never redirects to a country page.
 * - Each country page ("/best-dating-sites-usa", "-uk", ...) separately
 *   targets geo-modified terms ("best dating sites in USA") with its own
 *   canonical, content, and ranking, so both layers can rank.
 * hreflang ties the set together: homepage is en / x-default, each country
 * page declares its regional English variant.
 */
export function countryHreflangAlternates(): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const country of ALL_COUNTRY_OPTIONS) {
    languages[country.hreflang] = `${SITE_URL}${country.path === "/" ? "" : country.path}`;
  }
  languages["x-default"] = SITE_URL;
  return languages;
}

const COUNTRY_PATHS = new Set(COUNTRIES.map((c) => c.path));

export function buildDatingMetadata(path: string): Metadata {
  const entry = datingSeoByPath[path];
  if (!entry) throw new Error(`Missing dating SEO config for path: ${path}`);
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  const isCountryLayer = path === "/" || COUNTRY_PATHS.has(path);
  return {
    title: entry.title,
    description: entry.description,
    keywords: entry.keywords,
    alternates: {
      canonical: url,
      ...(isCountryLayer ? { languages: countryHreflangAlternates() } : {}),
    },
    openGraph: { title: entry.title, description: entry.description, url, type: "website" },
  };
}
