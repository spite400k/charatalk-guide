export type Character = {
  id: string
  displayName: string
  /** ガイド向けの短い特徴（確認前はプレースホルダ文言） */
  blurb: string
  /**
   * キャラ（作品）単位のアフィリエイトURL。
   * 未設定または `YOUR_…` のとき UI は「リンク準備中」＋ハブフォールバック。
   */
  affiliateUrl?: string
  /** 公式未確認の仮データである旨 */
  isPlaceholder?: boolean
}

/**
 * MVP: 公式確認前のプレースホルダのみ。
 * affiliateUrl は未設定 → 「リンク準備中」。
 */
export const characters: Character[] = [
  {
    id: 'sample-a',
    displayName: 'サンプルキャラA（プレースホルダ）',
    blurb:
      '公式で掲載可否を確認するまでの仮エントリです。実際の作品名・説明は確認後に差し替えます。',
    isPlaceholder: true,
  },
  {
    id: 'sample-b',
    displayName: 'サンプルキャラB（プレースホルダ）',
    blurb:
      '雰囲気の違う一例を並べるための仮エントリです。アフィリエイトURLは未発行です。',
    isPlaceholder: true,
  },
]

export function getCharacterById(id: string): Character | undefined {
  return characters.find((c) => c.id === id)
}
