import { describe, expect, it } from 'vitest'
import {
  buildRobotsTxt,
  buildSitemapXml,
  DEFAULT_SITE_ORIGIN,
  resolveSiteOrigin,
} from './seo.mjs'

describe('resolveSiteOrigin', () => {
  it('falls back to default when empty', () => {
    expect(resolveSiteOrigin('')).toEqual({
      origin: DEFAULT_SITE_ORIGIN,
      isPlaceholder: true,
    })
  })

  it('accepts https origin and strips trailing slash', () => {
    expect(resolveSiteOrigin('https://guide.example/')).toEqual({
      origin: 'https://guide.example',
      isPlaceholder: false,
    })
  })
})

describe('buildSitemapXml / buildRobotsTxt', () => {
  it('includes home and diagnosis', () => {
    const xml = buildSitemapXml('https://guide.example', {
      lastmod: '2026-10-17',
    })
    expect(xml).toContain('https://guide.example/')
    expect(xml).toContain('https://guide.example/diagnosis')
    expect(xml).toContain('2026-10-17')
  })

  it('points robots sitemap at origin', () => {
    expect(buildRobotsTxt('https://guide.example')).toContain(
      'Sitemap: https://guide.example/sitemap.xml',
    )
  })
})
