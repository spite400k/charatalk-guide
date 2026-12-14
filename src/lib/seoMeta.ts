/** ルート別の title / description / OG */

export const SITE_ORIGIN = (
  import.meta.env.VITE_SITE_ORIGIN?.replace(/\/+$/, '') ||
  'https://charatalk-guide.vercel.app'
) as string

export const SITE_NAME = 'はじめてのキャラトーク手帖' as const

/** 共有 OG 画像パス（MVP は簡易 SVG を後で差し替え可） */
export const DEFAULT_OG_IMAGE_PATH = '/og-default.svg' as const

export type SeoPath = '/' | '/diagnosis'

export type RouteSeo = {
  title: string
  description: string
  path: SeoPath
  ogImagePath: typeof DEFAULT_OG_IMAGE_PATH
}

export const homeSeo: RouteSeo = {
  title: 'はじめてのキャラトーク手帖｜DMM キャラトークの選び方',
  description:
    'DMM キャラトークを初めて使う方向けの非公式ガイド。サービスの位置づけとキャラ一例の見方を、落ち着いたトーンで整理します。',
  path: '/',
  ogImagePath: DEFAULT_OG_IMAGE_PATH,
}

export const diagnosisSeo: RouteSeo = {
  title: '雰囲気診断（準備中）｜はじめてのキャラトーク手帖',
  description:
    '合いそうなシナリオの雰囲気を絞る診断ページです。現在は準備中のスタブです。',
  path: '/diagnosis',
  ogImagePath: DEFAULT_OG_IMAGE_PATH,
}

export function seoForPath(pathname: string): RouteSeo {
  if (pathname === '/diagnosis' || pathname.startsWith('/diagnosis/')) {
    return diagnosisSeo
  }
  return homeSeo
}

export function absoluteUrl(path: string): string {
  if (path === '/') return `${SITE_ORIGIN}/`
  return `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`
}
