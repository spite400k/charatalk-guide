#!/usr/bin/env node
/**
 * public/sitemap.xml・robots.txt を生成する。
 * VITE_SITE_ORIGIN があればそれを使い、なければ DEFAULT_SITE_ORIGIN。
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  buildRobotsTxt,
  buildSitemapXml,
  DEFAULT_SITE_ORIGIN,
  resolveSiteOrigin,
} from './seo.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')

const { origin, isPlaceholder } = resolveSiteOrigin(process.env.VITE_SITE_ORIGIN)
mkdirSync(publicDir, { recursive: true })
writeFileSync(
  join(publicDir, 'sitemap.xml'),
  buildSitemapXml(origin, { lastmod: new Date() }),
  'utf8',
)
writeFileSync(join(publicDir, 'robots.txt'), buildRobotsTxt(origin), 'utf8')

const note = isPlaceholder
  ? ` (default ${DEFAULT_SITE_ORIGIN}; override with VITE_SITE_ORIGIN if needed)`
  : ''
console.log(`SEO files written for ${origin}${note}`)
