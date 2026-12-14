/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_ORIGIN?: string
  readonly VITE_OFFICIAL_BASE_URL?: string
  readonly VITE_AFFILIATE_HUB_URL?: string
  readonly [key: `VITE_AFFILIATE_CHAR_${string}`]: string | undefined
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
