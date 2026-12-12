import { NextResponse, type NextRequest } from "next/server";

import { COUNTRY_COOKIE, COUNTRY_HEADER, resolveCountryCode } from "@/lib/geo";

export function proxy(request: NextRequest) {
  const cookie = request.cookies.get(COUNTRY_COOKIE)?.value;
  const { code, source } = resolveCountryCode({ cookie, headers: request.headers });

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(COUNTRY_HEADER, code);
  requestHeaders.set("x-om-country-source", source);

  const response = NextResponse.next({ request: { headers: requestHeaders } });

  // Persist CDN-detected country so the visitor can override it once via the switcher.
  if (source === "geo") {
    response.cookies.set(COUNTRY_COOKIE, code, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml|go/).*)"],
};
