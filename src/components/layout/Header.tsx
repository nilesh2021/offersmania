"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import Logo from "@/components/brand/Logo";
import CountrySwitcher from "@/components/dating/CountrySwitcher";

const navLinks = [
  { href: "/", label: "Rankings" },
  { href: "/casual-dating-sites", label: "Casual" },
  { href: "/local-dating-sites", label: "Local" },
  { href: "/mature-dating-sites", label: "Mature" },
  { href: "/tinder-alternatives", label: "Alternatives" },
];

export default function Header({ activeCountryCode = "WW" }: { activeCountryCode?: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0408]/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2 sm:px-6">
        <Logo variant="onDark" />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`rounded-full px-3 py-2 text-sm font-medium transition hover:text-white ${isActive(href) ? "text-white" : "text-slate-300"}`}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <CountrySwitcher activeCode={activeCountryCode} />
          <span className="hidden rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#f3c9a8] sm:inline-flex">
            18+
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white transition hover:bg-white/10 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-white/10 bg-[#0a0408] lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4" aria-label="Mobile">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                className={`rounded-lg px-3 py-3 text-sm font-medium ${isActive(href) ? "bg-white/10 text-white" : "text-slate-300 hover:bg-white/5 hover:text-white"}`}
              >
                {label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
