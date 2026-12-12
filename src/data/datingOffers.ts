export type DatingOffer = {
  rank: number;
  name: string;
  rating: string;
  bestFor: string;
  slug: string;
  tagline: string;
  bullets: string[];
  hub: boolean;
  glow: string;
  /** Country codes this offer actively accepts members from. "WW" = worldwide. */
  countries: string[];
};

const EVERYWHERE = ["WW", "US", "CA", "GB", "AU", "DE"];

export const allDatingOffers: DatingOffer[] = [
  {
    rank: 1,
    name: "RealSexClub",
    rating: "9.8",
    bestFor: "Casual chemistry",
    slug: "realsexclub",
    tagline: "Discreet adult connections with people who already know what they want.",
    bullets: ["Minutes to join", "Active tonight", "Private chat"],
    hub: true,
    countries: EVERYWHERE,
    glow: "from-rose-500/40 to-fuchsia-700/20",
  },
  {
    rank: 2,
    name: "NaughtyCharm",
    rating: "9.6",
    bestFor: "Flirty dating",
    slug: "naughtycharm",
    tagline: "Playful, premium matching for adults who like a little tension.",
    bullets: ["Polished profiles", "Fast replies", "Worldwide members"],
    hub: true,
    countries: EVERYWHERE,
    glow: "from-amber-400/30 to-rose-600/20",
  },
  {
    rank: 3,
    name: "CheekyCrush",
    rating: "9.4",
    bestFor: "Chat & chemistry",
    slug: "cheekycrush",
    tagline: "Start a conversation, keep it spicy, take it further when it clicks.",
    bullets: ["Easy icebreakers", "Mobile-first", "Real-time chat"],
    hub: true,
    countries: EVERYWHERE,
    glow: "from-fuchsia-400/30 to-pink-700/20",
  },
  {
    rank: 4,
    name: "DirtyDating",
    rating: "9.3",
    bestFor: "No-strings nights",
    slug: "dirtydating",
    tagline: "Skip the small talk. Match with adults looking for the same thing.",
    bullets: ["Direct intent", "Large member base", "Quick setup"],
    hub: true,
    countries: EVERYWHERE,
    glow: "from-rose-400/25 to-red-800/20",
  },
  {
    rank: 5,
    name: "FuckFinder",
    rating: "9.1",
    bestFor: "Local hookups",
    slug: "fuckfinder",
    tagline: "See who's nearby and ready to meet — location-first matching.",
    bullets: ["Near you", "Simple interface", "Fast signup"],
    hub: true,
    countries: EVERYWHERE,
    glow: "from-orange-400/25 to-rose-800/20",
  },
];

export const hubOffers = allDatingOffers.filter((offer) => offer.hub);

export function offersForCountry(country: { offerSlugs: string[] }): DatingOffer[] {
  const ordered = country.offerSlugs
    .map((slug) => allDatingOffers.find((offer) => offer.slug === slug))
    .filter((offer): offer is DatingOffer => Boolean(offer));
  return ordered.length > 0 ? ordered : hubOffers;
}

export const datingOffers = hubOffers;

/** The only offers on the site: 5 general offers, applicable to every country. */
export const GENERAL_OFFER_SLUGS = hubOffers.map((o) => o.slug);

export function offersBySlugs(slugs: string[]) {
  return slugs
    .map((slug) => allDatingOffers.find((offer) => offer.slug === slug))
    .filter((offer): offer is DatingOffer => Boolean(offer));
}
