"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { AGE_COOKIE } from "@/lib/geo";

function hasAgeCookie() {
  return document.cookie.split("; ").some((row) => row.startsWith(`${AGE_COOKIE}=`));
}

export default function AgeGate() {
  const [state, setState] = useState<"checking" | "open" | "closed" | "blocked">("checking");

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setState(hasAgeCookie() ? "closed" : "open");
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function confirm() {
    document.cookie = `${AGE_COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 365}; SameSite=Lax`;
    setState("closed");
  }

  if (state !== "open" && state !== "blocked") return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      data-testid="age-gate"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/15 bg-[#1a0c14] p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
        <span className="inline-flex rounded-full border border-[#d4af37]/40 bg-[#d4af37]/15 px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#f3c9a8]">
          18+ only
        </span>
        {state === "blocked" ? (
          <>
            <h2 id="age-gate-title" className="font-display mt-5 text-2xl font-bold text-white">
              Adults only
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              OffersMania compares adult dating platforms for people aged 18 or older. Please come back when you are 18+.
            </p>
            <a
              href="https://www.google.com"
              className="mt-6 inline-flex rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Leave this site
            </a>
          </>
        ) : (
          <>
            <h2 id="age-gate-title" className="font-display mt-5 text-2xl font-bold text-white">
              Are you 18 or older?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              This site compares adult dating platforms with adult-oriented content. Confirm your age to continue. Rankings stay visible to search engines; this gate is a confirmation step.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={confirm}
                data-testid="age-confirm"
                className="stay-white inline-flex items-center justify-center rounded-full bg-[#d4af37] px-6 py-3.5 text-sm font-semibold text-[#1a1204] transition hover:bg-[#e4c45a]"
              >
                I am 18+ — Enter
              </button>
              <button
                type="button"
                onClick={() => setState("blocked")}
                data-testid="age-reject"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                I am under 18 — Exit
              </button>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-slate-500">
              By entering you agree to our <Link href="/terms" className="underline underline-offset-2 hover:text-slate-300">Terms</Link> and{" "}
              <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-slate-300">Privacy Policy</Link>.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
