"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { COUNTRIES } from "@/data/countries";

const WORLDWIDE = { href: "/", label: "Worldwide" };

export default function CountryNav() {
  const pathname = usePathname();
  const links = [WORLDWIDE, ...COUNTRIES.map((c) => ({ href: c.path, label: c.name.replace(/^the /, "") }))];

  return (
    <nav className="hidden items-center gap-1 xl:flex" aria-label="Country pages">
      {links.map(({ href, label }) => {
        const active = href === "/" ? pathname === "/" : pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className={`rounded-full px-2.5 py-1.5 text-[11px] font-medium transition hover:text-white ${active ? "bg-white/10 text-white" : "text-slate-400"}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}