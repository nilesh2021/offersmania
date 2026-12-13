import type { GoPlacement, TrackingCountry } from "@/data/offers";

export function goHref(
  offerId: string,
  country: TrackingCountry,
  placement: Exclude<GoPlacement, "unknown">,
): string {
  const params = new URLSearchParams({
    country,
    placement,
  });
  return `/go/${offerId}?${params.toString()}`;
}