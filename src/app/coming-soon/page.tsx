/**
 * ============================================================================
 * Coming Soon / Holding Screen
 * ============================================================================
 *
 * Route: "/coming-soon"  (also rendered at "/" — see src/app/page.tsx)
 *
 * Purpose: while the owners are talking to investors the public site shows a
 * single black screen. The donation page stays live and is linked from here.
 *
 * Design: follows the site tokens in globals.css — flat black, Anton display
 * headings, Epilogue body, gold/orange accent. No gradients, no shadows, no
 * italics, no imagery.
 *
 * Implementation note: the root layout renders the GoFundMe banner, Navbar and
 * Footer on every route, so this screen paints itself as a fixed, full-viewport
 * overlay above them (z-200 vs the navbar's z-50). That keeps the shared layout
 * completely untouched, which makes this temporary state trivial to undo.
 *
 * To restore the normal site:
 *   1. Revert src/app/page.tsx to its previous version:
 *        git checkout HEAD~1 -- src/app/page.tsx
 *   2. Delete this folder (src/app/coming-soon/).
 * ============================================================================
 */

import type { Metadata } from "next";
import Link from "next/link";
import ScrollLock from "./ScrollLock";

export const metadata: Metadata = {
  title: "Flaget Hoop House 502 — Coming Soon",
  description:
    "Flaget Hoop House 502 will be up and running soon. Donations are open in the meantime.",
  robots: { index: false, follow: true },
};

export default function ComingSoonPage() {
  return (
    <div className="fixed inset-0 z-[200] w-full overflow-y-auto bg-black px-6 text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      <ScrollLock />
      <div className="flex min-h-full w-full flex-col items-center justify-center py-10 sm:py-14">
        <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
          {/* Location eyebrow */}
          <p className="mb-10 text-[11px] font-semibold uppercase tracking-[0.4em] text-brand-gold">
            Louisville, Kentucky
          </p>

          {/* Wordmark */}
          <h1 className="font-display text-5xl uppercase leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl">
            Flaget Hoop House
          </h1>

          {/* Gold rule */}
          <div className="my-8 h-px w-20 bg-brand-gold" aria-hidden="true" />

          {/* The message */}
          <p className="text-lg font-normal leading-relaxed text-white/80 md:text-2xl">
            will be up and running soon.
          </p>

          {/* Donation link — the donate page stays live */}
          <Link href="/donate" className="btn-cta mt-12 text-sm uppercase tracking-widest">
            Click Here To Donate
          </Link>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/45">
            Donations are open in the meantime. Every dollar goes back into the
            facility.
          </p>
        </div>
      </div>
    </div>
  );
}
