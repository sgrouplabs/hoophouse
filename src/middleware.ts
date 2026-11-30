/**
 * ============================================================================
 * Middleware — holding-screen gate (full lockdown)
 * ============================================================================
 *
 * While the owners are talking to investors the public site shows the
 * coming-soon screen (src/app/coming-soon/) and nothing else.
 *
 * Whitelist model: everything redirects to the holding screen except the paths
 * below. That is deliberate — a new page added to the app is hidden by default
 * rather than accidentally published.
 *
 * Open:
 *   /              holding screen
 *   /coming-soon   holding screen
 *   /donate        the owners asked to keep donations reachable
 *   /thankyou      post-donation landing, part of the donation flow
 *   /admin         staff dashboard
 *   /login         staff sign-in
 *   /api           everything the dashboard and forms need to function
 *   static assets  (.png/.jpg/.svg/.css/.js/.woff2 …)
 *
 * Closed (307 -> /): /about, /privacy, /waiver, /booking, /checkout and any
 * other route, including anything added later.
 *
 * 307 on purpose: temporary and method-preserving. Nothing here is a permanent
 * move — deleting this file restores the site exactly as it was.
 * ============================================================================
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Exact paths that stay reachable. */
const ALLOWED = new Set([
  "/",
  "/coming-soon",
  "/donate",
  "/thankyou",
  "/admin",
  "/login",
]);

/** Prefixes that stay reachable, with their subpaths. */
const ALLOWED_PREFIXES = ["/admin", "/login", "/api", "/donate", "/coming-soon"];

const ASSET = /\.(?:png|jpe?g|svg|webp|avif|ico|css|js|txt|xml|json|map|woff2?|ttf|otf)$/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (ALLOWED.has(pathname)) return NextResponse.next();
  if (ALLOWED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }
  if (ASSET.test(pathname)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  return NextResponse.redirect(url, 307);
}

export const config = {
  // Skip Next's own static/image endpoints; everything else goes through the gate.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
