"use client";

/**
 * ============================================================================
 * ScrollLock — client-side helper for the holding screen
 * ============================================================================
 *
 * The holding screen renders as a fixed overlay, but the document underneath
 * (GoFundMe banner + navbar + footer, rendered by the root layout) is still
 * taller than the viewport, so the browser paints its own scrollbar down the
 * right edge of the black screen. That reads as a broken page rather than a
 * deliberate one.
 *
 * This locks scrolling on <html> while the screen is mounted and restores the
 * previous value on unmount, so no global CSS is touched and other routes are
 * unaffected.
 * ============================================================================
 */

import { useEffect } from "react";

export default function ScrollLock() {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  return null;
}
