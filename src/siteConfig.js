/**
 * Per-deployment defaults. Prefer CI/build env (`VITE_*`) over editing committed values.
 */
export const siteConfig = {
  /**
   * Admin articles module (api-2 `websites.has_articles`). When false, no Articles nav or routes.
   * Enable in NES, then set `VITE_HAS_ARTICLES=true` on deploy (or flip this default).
   */
  hasArticles: false
}
