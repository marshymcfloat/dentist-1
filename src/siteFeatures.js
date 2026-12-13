import { siteConfig } from './siteConfig.js'

function parseBoolEnv(value) {
  if (value == null || String(value).trim() === '') return null
  const normalized = String(value).trim().toLowerCase()
  return normalized === '1' || normalized === 'true' || normalized === 'yes'
}

/** Mirrors NES `websites.has_articles` — set per site, override at build with `VITE_HAS_ARTICLES`. */
export function hasArticles() {
  const fromEnv = parseBoolEnv(import.meta.env.VITE_HAS_ARTICLES)
  if (fromEnv != null) return fromEnv
  return Boolean(siteConfig.hasArticles)
}
