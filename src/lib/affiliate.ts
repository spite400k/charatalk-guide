import type { Character } from '../data/characters'

/**
 * 公式ベースURL（未確認のためプレースホルダ）。
 * 本番では VITE_OFFICIAL_BASE_URL または確認後の定数差し替えを想定。
 */
export const OFFICIAL_BASE_PLACEHOLDER =
  'https://example.com/dmm-charatalk-official'

const PLACEHOLDER_PREFIX = 'YOUR_'
const PLACEHOLDER_EXACT = 'YOUR_AFFILIATE_URL'

function cleanEnv(value: string | undefined): string | undefined {
  const trimmed = value?.trim()
  if (!trimmed) return undefined
  if (trimmed === PLACEHOLDER_EXACT) return undefined
  if (trimmed.startsWith(PLACEHOLDER_PREFIX)) return undefined
  return trimmed
}

export type AffiliateEnv = {
  VITE_AFFILIATE_HUB_URL?: string
  VITE_OFFICIAL_BASE_URL?: string
  [key: string]: string | undefined
}

/** 公式（または一覧）フォールバック URL */
export function officialFallbackUrl(env: AffiliateEnv = import.meta.env): string {
  return cleanEnv(env.VITE_OFFICIAL_BASE_URL) ?? OFFICIAL_BASE_PLACEHOLDER
}

/**
 * ハブ（一覧）用 URL。
 * 1) VITE_AFFILIATE_HUB_URL
 * 2) 公式フォールバック
 */
export function resolveHubAffiliateUrl(
  env: AffiliateEnv = import.meta.env,
): string {
  return cleanEnv(env.VITE_AFFILIATE_HUB_URL) ?? officialFallbackUrl(env)
}

/** env キー: VITE_AFFILIATE_CHAR_<ID>（ハイフンはアンダースコア） */
export function characterEnvKey(characterId: string): string {
  return `VITE_AFFILIATE_CHAR_${characterId.replace(/-/g, '_').toUpperCase()}`
}

export function isPlaceholderAffiliateUrl(value: string | undefined): boolean {
  const trimmed = value?.trim()
  if (!trimmed) return true
  if (trimmed === PLACEHOLDER_EXACT) return true
  return trimmed.startsWith(PLACEHOLDER_PREFIX)
}

export type CharacterAffiliateResolution = {
  characterId: string
  /** 発行済みなら URL。プレースホルダ／未設定なら null */
  url: string | null
  ready: boolean
  /** 一覧／公式フォールバック */
  hubUrl: string
}

/**
 * キャラ単位URLの優先順:
 * 1) VITE_AFFILIATE_CHAR_<ID>
 * 2) characters の affiliateUrl（プレースホルダ以外）
 * 3) 未発行 → ready:false（UIは「リンク準備中」＋ハブフォールバック）
 */
export function resolveCharacterAffiliate(
  character: Character,
  env: AffiliateEnv = import.meta.env,
): CharacterAffiliateResolution {
  const fromEnv = cleanEnv(env[characterEnvKey(character.id)])
  const fromConfig = cleanEnv(character.affiliateUrl)
  const url = fromEnv ?? fromConfig ?? null

  return {
    characterId: character.id,
    url,
    ready: Boolean(url),
    hubUrl: resolveHubAffiliateUrl(env),
  }
}
