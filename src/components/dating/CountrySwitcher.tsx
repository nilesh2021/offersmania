"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { usePathname } from "next/navigation";

import { ALL_COUNTRY_OPTIONS } from "@/data/countries";

export default function CountrySwitcher({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const current =
    ALL_COUNTRY_OPTIONS.find((c) => (c.path === "/" ? pathname === "/" : pathname === c.path)) ??
    ALL_COUNTRY_OPTIONS[0];

  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <Globe className="h-4 w-4 shrink-0 text-[#f3c9a8]" aria-hidden />
      <span className="sr-only">Country pages</span>
      <details className="relative group">
        <summary className="max-w-[10rem] cursor-pointer list-none rounded-full border border-white/15 px-3 py-2 text-xs font-medium text-white outline-none transition hover:border-rose-400/40 [&::-webkit-details-marker]:hidden">
          {current.code === "WW" ? "Worldwide" : current.name.replace(/^the /, "")}
        </summary>
        <ul className="absolute right-0 z-50 mt-2 min-w-[11rem] rounded-xl border border-white/15 bg-[#1a0c14] py-1 shadow-xl">
          {ALL_COUNTRY_OPTIONS.map((country) => (
            <li key={country.code}>
              <Link
                href={country.path}
                className="block px-3 py-2 text-xs text-slate-200 hover:bg-white/10 hover:text-white"
              >
                {country.code === "WW" ? "Worldwide" : country.name.replace(/^the /, "")}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}