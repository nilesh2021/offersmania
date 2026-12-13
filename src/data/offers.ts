export type TrackingCountry =
  | "worldwide"
  | "usa"
  | "uk"
  | "canada"
  | "germany"
  | "australia";

export type GoPlacement =
  | "hero"
  | "card"
  | "table"
  | "bottom"
  | "niche"
  | "header"
  | "unknown";

export type Offer = {
  id: string;
  name: string;
  network: "crakrevenue";
  category: "general" | "niche";
  countries: TrackingCountry[];
  trackingUrl: string;
  featured?: boolean;
  bestFor: string;
  tagline: string;
  bullets: string[];
  glow: string;
};

/** @deprecated Use Offer — kept for components during migration */
export type DatingOffer = Offer & { slug: string };

// TODO: confirm in my CrakRevenue dashboard whether this ID uses a capital "I" (SF_006OG000004ImDN) or a lowercase "l" (SF_006OG000004lmDN).
export const AFF_SUB5 = "SF_006OG000004lmDN";

const ALL_TRACKING: TrackingCountry[] = [
  "worldwide",
  "usa",
  "uk",
  "canada",
  "germany",
  "australia",
];

const GO_COUNTRIES = new Set<string>(ALL_TRACKING);
const GO_PLACEMENTS = new Set<string>([
  "hero",
  "card",
  "table",
  "bottom",
  "niche",
  "header",
]);

const CATALOG: Offer[] = [
  {
    id: "fuckfinder",
    name: "FuckFinder",
    network: "crakrevenue",
    category: "general",
    countries: ALL_TRACKING,
    trackingUrl: "https://t.datsk5.com/358917/7346",
    featured: true,
    bestFor: "Nearby matches",
    tagline: "Location-first adult dating with a straightforward signup and private chat.",
    bullets: ["Local filters", "Mobile-friendly", "Free to join"],
    glow: "from-orange-400/25 to-rose-800/20",
  },
  {
    id: "realsexclub",
    name: "RealSexClub",
    network: "crakrevenue",
    category: "general",
    countries: ALL_TRACKING,
    trackingUrl: "https://t.datsk5.com/358917/7964",
    bestFor: "Direct intent",
    tagline: "Adult connections for people who prefer clear chemistry over long small talk.",
    bullets: ["Quick register", "Private messaging", "Discreet profiles"],
    glow: "from-rose-500/40 to-fuchsia-700/20",
  },
  {
    id: "singleflirt",
    name: "SingleFlirt",
    network: "crakrevenue",
    category: "general",
    countries: ALL_TRACKING,
    trackingUrl: "https://t.datsk5.com/358917/5528",
    bestFor: "Flirty chat",
    tagline: "Light, playful adult dating built around conversation and chemistry.",
    bullets: ["Icebreakers", "Browse free", "Chat-focused"],
    glow: "from-fuchsia-400/30 to-pink-700/20",
  },
  {
    id: "manfinder",
    name: "ManFinder",
    network: "crakrevenue",
    category: "niche",
    countries: ALL_TRACKING,
    trackingUrl: "https://t.datsk5.com/358917/6488",
    bestFor: "Men seeking men",
    tagline: "A niche room aimed at men who want to meet and chat with other men.",
    bullets: ["Men-focused", "Private chat", "Easy profiles"],
    glow: "from-violet-400/35 to-fuchsia-600/20",
  },
  {
    id: "fremdgehen69",
    name: "Fremdgehen69",
    network: "crakrevenue",
    category: "general",
    countries: ["germany"],
    trackingUrl: "https://t.datsk5.com/358917/5282/0?po=6456",
    bestFor: "Germany · discreet dating",
    tagline: "Adult dating with a strong German member base — for adults in Germany only.",
    bullets: ["DE-focused", "Discreet chat", "Free signup"],
    glow: "from-amber-400/25 to-rose-800/15",
  },
];

function withSlug(offer: Offer): DatingOffer {
  return { ...offer, slug: offer.id };
}

export function getOffer(id: string): Offer | undefined {
  return CATALOG.find((o) => o.id === id);
}

export function allOffers(): Offer[] {
  return [...CATALOG];
}

export function offersByIds(ids: string[]): DatingOffer[] {
  return ids
    .map((id) => getOffer(id))
    .filter((o): o is Offer => Boolean(o))
    .map(withSlug);
}

export function normalizeGoCountry(raw: string | null | undefined): TrackingCountry {
  const v = (raw ?? "").trim().toLowerCase();
  if (GO_COUNTRIES.has(v)) return v as TrackingCountry;
  return "worldwide";
}

export function normalizeGoPlacement(raw: string | null | undefined): GoPlacement {
  const v = (raw ?? "").trim().toLowerCase();
  if (GO_PLACEMENTS.has(v) && v !== "unknown") return v as Exclude<GoPlacement, "unknown">;
  if (v === "") return "unknown";
  return GO_PLACEMENTS.has(v) ? (v as GoPlacement) : "unknown";
}

export function buildTrackingRedirectUrl(
  offer: Offer,
  params: { country: TrackingCountry; placement: GoPlacement },
): string {
  const url = new URL(offer.trackingUrl);
  url.searchParams.set("aff_sub5", AFF_SUB5);
  url.searchParams.set("aff_sub2", "offersmania");
  url.searchParams.set("aff_sub3", params.country);
  url.searchParams.set("aff_sub4", params.placement);
  return url.toString();
}

const MAIN_ORDER_DEFAULT: string[] = ["fuckfinder", "realsexclub", "singleflirt"];
const MAIN_ORDER_GERMANY: string[] = ["fremdgehen69", "fuckfinder", "realsexclub"];

export function getMainOffersForTrackingCountry(country: TrackingCountry): DatingOffer[] {
  const order = country === "germany" ? MAIN_ORDER_GERMANY : MAIN_ORDER_DEFAULT;
  return offersByIds(order).filter((o) => o.countries.includes(country));
}

export function getManfinderOffer(): DatingOffer | undefined {
  const o = getOffer("manfinder");
  return o ? withSlug(o) : undefined;
}

export function getFremdgehen69Offer(): DatingOffer | undefined {
  const o = getOffer("fremdgehen69");
  return o ? withSlug(o) : undefined;
}

/** Worldwide homepage main trio (excludes DE-only and separate niche blocks). */
export function getWorldwideMainOffers(): DatingOffer[] {
  return offersByIds(MAIN_ORDER_DEFAULT);
}

export function offersForCountryConfig(offerIds: string[], trackingCountry: TrackingCountry): DatingOffer[] {
  return offersByIds(offerIds).filter((o) => o.countries.includes(trackingCountry));
}