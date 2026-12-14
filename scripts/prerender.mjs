#!/usr/bin/env node
/**
 * ビルド後プリレンダー（React SSR / renderToString）。
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createServer } from 'vite'

export const PRERENDER_ROUTES = Object.freeze([
  {
    path: '/',
    outFile: 'index.html',
    mustInclude: ['はじめてのキャラトーク手帖', 'このサイトについて'],
  },
  {
    path: '/diagnosis',
    outFile: 'diagnosis/index.html',
    mustInclude: ['雰囲気診断', '準備中'],
  },
])

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const distDir = join(root, 'dist')

/** @param {string} html */
export function rootInnerHtml(html) {
  const match = html.match(
    /<div id="root"[^>]*>([\s\S]*)<\/div>\s*(?:<noscript\b[\s\S]*?<\/noscript>\s*)?<\/body>/i,
  )
  return match?.[1] ?? ''
}

/**
 * @param {string} html
 * @param {{ path: string, mustInclude: readonly string[] }} route
 */
export function assertPrerenderedHtml(html, route) {
  const inner = rootInnerHtml(html)
  if (!inner || !inner.trim()) {
    throw new Error(`[prerender] ${route.path}: #root is empty`)
  }
  if (!/<h1[\s>]/i.test(inner)) {
    throw new Error(`[prerender] ${route.path}: #root has no <h1>`)
  }
  for (const needle of route.mustInclude) {
    if (!inner.includes(needle)) {
      throw new Error(
        `[prerender] ${route.path}: #root missing expected text: ${needle}`,
      )
    }
  }
  if (!html.includes('rel="canonical"') && !html.includes("rel='canonical'")) {
    throw new Error(`[prerender] ${route.path}: missing canonical`)
  }
  if (!html.includes('og:title')) {
    throw new Error(`[prerender] ${route.path}: missing og:title`)
  }
}

/**
 * @param {string} html
 * @param {{ title: string, description: string, path: string, ogImagePath: string }} seo
 * @param {(path: string) => string} absoluteUrl
 * @param {string} siteOrigin
 */
export function applyRouteSeo(html, seo, absoluteUrl, siteOrigin) {
  const url = absoluteUrl(seo.path)
  const image = `${siteOrigin}${seo.ogImagePath}`
  let next = html
  next = next.replace(
    /<title>[^<]*<\/title>/i,
    `<title>${escapeHtml(seo.title)}</title>`,
  )
  next = replaceMetaByName(next, 'description', seo.description)
  next = replaceLinkCanonical(next, url)
  next = replaceMetaByProperty(next, 'og:title', seo.title)
  next = replaceMetaByProperty(next, 'og:description', seo.description)
  next = replaceMetaByProperty(next, 'og:url', url)
  next = replaceMetaByProperty(next, 'og:image', image)
  next = replaceMetaByName(next, 'twitter:title', seo.title)
  next = replaceMetaByName(next, 'twitter:description', seo.description)
  next = replaceMetaByName(next, 'twitter:image', image)
  return next
}

/** @param {string} value */
function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

/**
 * @param {string} html
 * @param {string} name
 * @param {string} content
 */
function replaceMetaByName(html, name, content) {
  const re = new RegExp(
    `(<meta\\s+[^>]*name=["']${name}["'][^>]*content=["'])([^"']*)(["'][^>]*>)`,
    'i',
  )
  if (re.test(html)) {
    return html.replace(re, `$1${escapeHtml(content)}$3`)
  }
  const reAlt = new RegExp(
    `(<meta\\s+[^>]*content=["'])([^"']*)(["'][^>]*name=["']${name}["'][^>]*>)`,
    'i',
  )
  if (reAlt.test(html)) {
    return html.replace(reAlt, `$1${escapeHtml(content)}$3`)
  }
  return html
}

/**
 * @param {string} html
 * @param {string} property
 * @param {string} content
 */
function replaceMetaByProperty(html, property, content) {
  const re = new RegExp(
    `(<meta\\s+[^>]*property=["']${property}["'][^>]*content=["'])([^"']*)(["'][^>]*>)`,
    'i',
  )
  if (re.test(html)) {
    return html.replace(re, `$1${escapeHtml(content)}$3`)
  }
  const reAlt = new RegExp(
    `(<meta\\s+[^>]*content=["'])([^"']*)(["'][^>]*property=["']${property}["'][^>]*>)`,
    'i',
  )
  if (reAlt.test(html)) {
    return html.replace(reAlt, `$1${escapeHtml(content)}$3`)
  }
  return html
}

/** @param {string} html @param {string} href */
function replaceLinkCanonical(html, href) {
  const re = /(<link\s+[^>]*rel=["']canonical["'][^>]*href=["'])([^"']*)(["'][^>]*>)/i
  if (re.test(html)) {
    return html.replace(re, `$1${href}$3`)
  }
  const reAlt =
    /(<link\s+[^>]*href=["'])([^"']*)(["'][^>]*rel=["']canonical["'][^>]*>)/i
  if (reAlt.test(html)) {
    return html.replace(reAlt, `$1${href}$3`)
  }
  return html
}

/**
 * @param {string} template
 * @param {string} appHtml
 */
export function injectAppHtml(template, appHtml) {
  if (!template.includes('<div id="root"></div>')) {
    const emptied = template.replace(
      /<div id="root"[^>]*>[\s\S]*?<\/div>(\s*(?:<noscript\b))/i,
      '<div id="root"></div>$1',
    )
    if (emptied.includes('<div id="root"></div>')) {
      return emptied.replace(
        '<div id="root"></div>',
        `<div id="root">${appHtml}</div>`,
      )
    }
    throw new Error('[prerender] template is missing empty #root')
  }
  return template.replace(
    '<div id="root"></div>',
    `<div id="root">${appHtml}</div>`,
  )
}

async function prerender() {
  const template = readFileSync(join(distDir, 'index.html'), 'utf8')
  const vite = await createServer({
    root,
    server: { middlewareMode: true },
    appType: 'custom',
  })

  try {
    const { render } = await vite.ssrLoadModule('/src/entry-server.tsx')
    const { absoluteUrl, seoForPath, SITE_ORIGIN } =
      await vite.ssrLoadModule('/src/lib/seoMeta.ts')

    for (const route of PRERENDER_ROUTES) {
      console.log(`[prerender] ${route.path}`)
      const appHtml = render(route.path)
      const seo = seoForPath(route.path)
      let html = injectAppHtml(template, appHtml)
      html = applyRouteSeo(html, seo, absoluteUrl, SITE_ORIGIN)
      assertPrerenderedHtml(html, route)
      const outPath = join(distDir, route.outFile)
      mkdirSync(dirname(outPath), { recursive: true })
      writeFileSync(outPath, html, 'utf8')
      console.log(`[prerender] wrote ${route.outFile}`)
    }
  } finally {
    await vite.close()
  }
  console.log('[prerender] done (React SSR, no browser)')
}

const isMain =
  Boolean(process.argv[1]) &&
  import.meta.url === pathToFileURL(process.argv[1]).href

if (isMain) {
  prerender().catch((error) => {
    console.error(error)
    process.exit(1)
  })
}
