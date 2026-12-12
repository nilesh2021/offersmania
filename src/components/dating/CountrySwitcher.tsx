"use client";

import { Globe } from "lucide-react";
import { useRouter } from "next/navigation";

import { ALL_COUNTRY_OPTIONS } from "@/data/countries";
import { COUNTRY_COOKIE } from "@/lib/geo";

type Props = { activeCode: string; className?: string };

export default function CountrySwitcher({ activeCode, className = "" }: Props) {
  const router = useRouter();
  const value = ALL_COUNTRY_OPTIONS.some((c) => c.code === activeCode) ? activeCode : "WW";

  function onChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const country = ALL_COUNTRY_OPTIONS.find((c) => c.code === event.target.value) ?? ALL_COUNTRY_OPTIONS[0];
    document.cookie = `${COUNTRY_COOKIE}=${country.code}; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    router.push(country.path);
    router.refresh();
  }

  return (
    <label className={`inline-flex items-center gap-2 text-xs text-slate-300 ${className}`}>
      <Globe className="h-4 w-4 shrink-0 text-[#f3c9a8]" aria-hidden />
      <span className="sr-only">Choose your country</span>
      <select
        aria-label="Choose your country"
        data-testid="country-switcher"
        value={value}
        onChange={onChange}
        style={{ backgroundColor: "#1a0c14", color: "#fff", colorScheme: "dark" }}
        className="max-w-[9.5rem] cursor-pointer rounded-full border border-white/15 px-3 py-2 text-xs font-medium text-white outline-none transition hover:border-rose-400/40 focus:border-rose-400/60"
      >
        {ALL_COUNTRY_OPTIONS.map((country) => (
          <option key={country.code} value={country.code} className="bg-[#1a0c14] text-white">
            {country.code === "WW" ? "Worldwide" : country.name.replace(/^the /, "")}
          </option>
        ))}
      </select>
    </label>
  );
}
