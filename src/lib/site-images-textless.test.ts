import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { homeSeo } from './seoMeta'

const root = process.cwd()

describe('site images stay text-free', () => {
  it('og-default.svg has no visible <text> nodes', () => {
    const svg = readFileSync(join(root, 'public/og-default.svg'), 'utf8')
    expect(svg).not.toMatch(/<text[\s>]/i)
  })

  it('favicon.svg has no visible <text> nodes', () => {
    const svg = readFileSync(join(root, 'public/favicon.svg'), 'utf8')
    expect(svg).not.toMatch(/<text[\s>]/i)
  })

  it('keeps brand title/description in SEO meta (not in OG image pixels)', () => {
    expect(homeSeo.title).toContain('はじめてのキャラトーク手帖')
    expect(homeSeo.description.length).toBeGreaterThan(20)
    expect(homeSeo.ogImagePath).toBe('/og-default.jpg')
  })
})
