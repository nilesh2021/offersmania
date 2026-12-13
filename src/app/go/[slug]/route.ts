import { NextResponse } from "next/server";

import {
  buildTrackingRedirectUrl,
  getOffer,
  normalizeGoCountry,
  normalizeGoPlacement,
} from "@/data/offers";

type Context = { params: Promise<{ slug: string }> };

export async function GET(request: Request, context: Context) {
  const { slug } = await context.params;
  const offer = getOffer(slug);

  if (!offer) {
    return NextResponse.redirect(new URL("/", request.url), 307);
  }

  const { searchParams } = new URL(request.url);
  const country = normalizeGoCountry(searchParams.get("country"));
  const placement = normalizeGoPlacement(searchParams.get("placement"));

  const destination = buildTrackingRedirectUrl(offer, { country, placement });
  return NextResponse.redirect(destination, 307);
}