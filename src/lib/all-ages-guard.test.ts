import { describe, expect, it } from 'vitest'
import { forbiddenMarkers, scanRepo } from '../../scripts/check-all-ages.mjs'

describe('all-ages content guard', () => {
  it('defines the expected marker set via fragments', () => {
    const markers = forbiddenMarkers()
    expect(markers).toHaveLength(5)
    // 断片結合結果のみ検証（リテラル禁止語をこのファイルに書かない）
    expect(markers.every((m) => typeof m === 'string' && m.length > 2)).toBe(
      true,
    )
  })

  it('fails the suite if the repo contains adult / cross-site markers', () => {
    const result = scanRepo()
    expect(result.hits, JSON.stringify(result.hits, null, 2)).toEqual([])
    expect(result.ok).toBe(true)
  })
})
