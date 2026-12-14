/**
 * SEO helpers for sitemap.xml / robots.txt
 */

export const INDEXABLE_PATHS = Object.freeze(['/', '/diagnosis'])

export const INDEXABLE_PATH_BLURBS = Object.freeze({
  '/': 'DMM キャラトークの初めて向け非公式ガイド（選び方・キャラ一例）',
  '/diagnosis': '雰囲気診断（準備中スタブ）',
})

/** 未設定時の仮オリジン（本番は VITE_SITE_ORIGIN で上書き） */
export const DEFAULT_SITE_ORIGIN = 'https://charatalk-guide.vercel.app'

/**
 * @param {string | undefined | null} raw
 * @returns {{ origin: string, isPlaceholder: boolean }}
 */
export function resolveSiteOrigin(raw) {
  const trimmed = String(raw ?? '')
    .trim()
    .replace(/\/+$/, '')
  if (!trimmed) {
    return { origin: DEFAULT_SITE_ORIGIN, isPlaceholder: true }
  }
  try {
    const url = new URL(trimmed)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return { origin: DEFAULT_SITE_ORIGIN, isPlaceholder: true }
    }
    return { origin: url.origin, isPlaceholder: false }
  } catch {
    return { origin: DEFAULT_SITE_ORIGIN, isPlaceholder: true }
  }
}

/**
 * @param {string} origin
 * @param {readonly string[]} [paths]
 */
export function absoluteUrls(origin, paths = INDEXABLE_PATHS) {
  const base = origin.replace(/\/+$/, '')
  return paths.map((path) => {
    if (path === '/') return `${base}/`
    return `${base}${path.startsWith('/') ? path : `/${path}`}`
  })
}

/**
 * @param {Date | string | undefined | null} [value]
 * @returns {string | undefined}
 */
export function formatSitemapLastmod(value = new Date()) {
  if (value == null || value === '') return undefined
  if (typeof value === 'string') {
    const trimmed = value.trim()
    if (/^\d{4}-\d{2}-\d{2}/.test(trimmed)) return trimmed.slice(0, 10)
    const parsed = new Date(trimmed)
    if (Number.isNaN(parsed.getTime())) return undefined
    return parsed.toISOString().slice(0, 10)
  }
  if (Number.isNaN(value.getTime())) return undefined
  return value.toISOString().slice(0, 10)
}

/**
 * @param {string} origin
 * @param {{ lastmod?: Date | string | null }} [options]
 */
export function buildSitemapXml(origin, options = {}) {
  const urls = absoluteUrls(origin)
  const lastmod = formatSitemapLastmod(options.lastmod ?? new Date())
  const lastmodLine = lastmod
    ? `\n    <lastmod>${escapeXml(lastmod)}</lastmod>`
    : ''
  const body = urls
    .map(
      (loc) => `  <url>
    <loc>${escapeXml(loc)}</loc>${lastmodLine}
    <changefreq>weekly</changefreq>
  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>
`
}

/** @param {string} origin */
export function buildRobotsTxt(origin) {
  const sitemapUrl = `${origin.replace(/\/+$/, '')}/sitemap.xml`
  return `User-agent: *
Allow: /

Sitemap: ${sitemapUrl}
`
}

/** @param {string} value */
function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')
}
