import { describe, expect, it } from 'vitest'
import type { Character } from '../data/characters'
import {
  characterEnvKey,
  isPlaceholderAffiliateUrl,
  OFFICIAL_BASE_PLACEHOLDER,
  officialFallbackUrl,
  resolveCharacterAffiliate,
  resolveHubAffiliateUrl,
} from './affiliate'

const sample: Character = {
  id: 'sample-a',
  displayName: 'サンプルキャラA（プレースホルダ）',
  blurb: '掲載確認前の仮データです。',
  isPlaceholder: true,
}

describe('officialFallbackUrl / resolveHubAffiliateUrl', () => {
  it('uses placeholder official URL by default', () => {
    expect(officialFallbackUrl({})).toBe(OFFICIAL_BASE_PLACEHOLDER)
    expect(resolveHubAffiliateUrl({})).toBe(OFFICIAL_BASE_PLACEHOLDER)
  })

  it('prefers hub affiliate env, then official env', () => {
    expect(
      resolveHubAffiliateUrl({
        VITE_AFFILIATE_HUB_URL: 'https://aff.example/hub',
        VITE_OFFICIAL_BASE_URL: 'https://official.example/',
      }),
    ).toBe('https://aff.example/hub')

    expect(
      resolveHubAffiliateUrl({
        VITE_OFFICIAL_BASE_URL: 'https://official.example/',
      }),
    ).toBe('https://official.example/')

    expect(
      resolveHubAffiliateUrl({
        VITE_AFFILIATE_HUB_URL: 'YOUR_AFFILIATE_URL',
      }),
    ).toBe(OFFICIAL_BASE_PLACEHOLDER)
  })
})

describe('resolveCharacterAffiliate', () => {
  it('treats unset affiliateUrl as not ready and exposes hub fallback', () => {
    const resolved = resolveCharacterAffiliate(sample, {})
    expect(resolved.ready).toBe(false)
    expect(resolved.url).toBeNull()
    expect(resolved.hubUrl).toBe(OFFICIAL_BASE_PLACEHOLDER)
  })

  it('treats YOUR_ placeholders as not ready', () => {
    const withPlaceholder: Character = {
      ...sample,
      affiliateUrl: 'YOUR_AFFILIATE_CHAR_SAMPLE_A',
    }
    const resolved = resolveCharacterAffiliate(withPlaceholder, {})
    expect(resolved.ready).toBe(false)
    expect(resolved.url).toBeNull()
  })

  it('prefers env over config file', () => {
    const withConfig: Character = {
      ...sample,
      affiliateUrl: 'https://aff.example/from-config',
    }
    expect(
      resolveCharacterAffiliate(withConfig, {
        VITE_AFFILIATE_CHAR_SAMPLE_A: 'https://aff.example/from-env',
      }).url,
    ).toBe('https://aff.example/from-env')

    expect(resolveCharacterAffiliate(withConfig, {}).url).toBe(
      'https://aff.example/from-config',
    )
    expect(resolveCharacterAffiliate(withConfig, {}).ready).toBe(true)
  })

  it('builds env keys from character id', () => {
    expect(characterEnvKey('sample-a')).toBe('VITE_AFFILIATE_CHAR_SAMPLE_A')
    expect(characterEnvKey('hub-demo-01')).toBe(
      'VITE_AFFILIATE_CHAR_HUB_DEMO_01',
    )
  })

  it('detects placeholders', () => {
    expect(isPlaceholderAffiliateUrl(undefined)).toBe(true)
    expect(isPlaceholderAffiliateUrl('')).toBe(true)
    expect(isPlaceholderAffiliateUrl('YOUR_AFFILIATE_CHAR_X')).toBe(true)
    expect(isPlaceholderAffiliateUrl('https://aff.example/x')).toBe(false)
  })
})
