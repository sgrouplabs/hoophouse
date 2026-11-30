/**
 * ============================================================================
 * Middleware — holding-screen gate
 * ============================================================================
 *
 * While the owners are talking to investors the public site shows the
 * coming-soon screen (src/app/coming-soon/). The homepage already serves it and
 * carries `noindex`, but the rest of the old site was still publicly reachable —
 * /about, /privacy and /waiver rendered the full original pages complete with
 * navigation, which is exactly what an investor poking around would find.
 *
 * This redirects the content pages to the holding screen.
 *
 * Deliberately NOT gated:
 *   /donate      — the owners asked to keep donations reachable
 *   /booking     — live revenue path; blocking it is a business decision, not a
 *   /checkout      deployment detail, so it stays open until told otherwise
 *   /admin, /api, /login — staff access
 *
 * To hide everything except /donate instead (fully "defaced"), add the booking
 * and checkout paths to GATED and remove them from the allow list below.
 *
 * To disable this gate entirely: delete this file.
 * ============================================================================
 */

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/** Paths that show the holding screen instead of their original content. */
const GATED = ["/about", "/privacy", "/waiver"];

/** Prefixes that must keep working. */
const ALLOWED_PREFIXES = ["/donate", "/booking", "/checkout", "/admin", "/api", "/login", "/coming-soon"];

const ASSET = /\.(?:png|jpe?g|svg|webp|avif|ico|css|js|txt|xml|json|woff2?)$/i;

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/") return NextResponse.next();
  if (ASSET.test(pathname)) return NextResponse.next();
  if (ALLOWED_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }

  const isGated = GATED.some((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!isGated) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = "/";
  url.search = "";
  // 307 keeps the method and is explicitly temporary — nothing here is a
  // permanent move, the original pages come back when this file is removed.
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
