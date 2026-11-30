/**
 * ============================================================================
 * Home Route ("/")
 * ============================================================================
 *
 * TEMPORARY HOLDING STATE — the owners asked for a coming-soon screen while
 * they talk to investors. This route renders the screen in
 * src/app/coming-soon/ instead of the landing page.
 *
 * The landing page itself is untouched and still in git history. Its previous
 * version composed: Hero -> How It Works -> Scheduling -> FAQ -> CTA.
 *
 * To go back to the full site:
 *   1. Restore this file:  git log --oneline -- src/app/page.tsx
 *                          git checkout <commit-before-holding> -- src/app/page.tsx
 *   2. Delete src/app/coming-soon/
 *
 * Nothing else in the project was modified.
 * ============================================================================
 */

export { default, metadata } from "./coming-soon/page";
