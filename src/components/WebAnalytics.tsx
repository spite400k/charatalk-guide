import { Analytics } from '@vercel/analytics/react'

type WebAnalyticsProps = {
  /** 省略時は本番ビルドのみ有効（dev / test では無効） */
  enabled?: boolean
}

/**
 * Vercel Web Analytics（本番のみ）。
 * コンポーネントは null を返し useEffect でスクリプト注入するため、
 * prerender / SSR 文字列には影響しない。SPA の History 遷移はスクリプト側が追跡する。
 */
export function WebAnalytics({
  enabled = import.meta.env.PROD,
}: WebAnalyticsProps = {}) {
  if (!enabled) {
    return null
  }
  return <Analytics />
}
