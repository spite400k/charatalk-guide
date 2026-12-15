# はじめてのキャラトーク手帖

DMM キャラトーク向けの**全年齢・非公式**ガイド／アフィリエイト紹介サイト（MVP）。

ブランド名は公式サービス名と分けています。会話・課金・登録は公式側で完結し、当サイトは選び方の整理と紹介リンクのみを扱います。

## スタック

- Vite 8 + React 19 + TypeScript + react-router-dom 7
- Vitest + Testing Library
- oxlint
- `generate-seo` → Vite build → `prerender`（SSR 文字列）
- Vercel rewrite（`vercel.json`）
- Vercel Web Analytics（`@vercel/analytics`、本番ビルドのみ）

## ルート

| パス | 内容 |
| --- | --- |
| `/` | 一体型 LP（`#top` / `#about-service` / `#characters` / `#about`） |
| `/diagnosis` | 雰囲気診断のスタブ（準備中） |

## セットアップ

```bash
npm install
cp .env.example .env   # 必要に応じて編集（.env はコミットしない）
npm run dev
```

### スクリプト

| コマンド | 説明 |
| --- | --- |
| `npm test` | Vitest（アフィ解決・成人マーカーガード含む） |
| `npm run lint` | oxlint |
| `npm run build` | SEO 生成 → 型チェック → Vite → prerender |
| `npm run check:all-ages` | 成人／横断サイト標識の混入チェック |

### 環境変数

- `VITE_SITE_ORIGIN` … 本番オリジン（sitemap / robots / canonical）
- `VITE_OFFICIAL_BASE_URL` … 公式フォールバック URL
- `VITE_AFFILIATE_HUB_URL` … 一覧用アフィ URL
- `VITE_AFFILIATE_CHAR_<ID>` … キャラ単位アフィ（ハイフンは `_`）

解決順（キャラ CTA）: **env > data.affiliateUrl > 未発行（「リンク準備中」＋ハブ／公式フォールバック）**

## サイト画像（`public/`）

| ファイル | 用途 |
| --- | --- |
| `og-default.jpg` | OG / Twitter 共有（1200×630・文字なし） |
| `og-default.svg` | 図形のみのフォールバック（文字なし） |
| `hero-notebook.webp` / `.jpg` | LP ヒーロー背景イラスト（吹き出しは空） |
| `favicon.svg` / `favicon-32.png` | ファビコン（イニシャル等の文字なし） |
| `apple-touch-icon.png` | iOS ホーム画面アイコン |
| `icon-192.png` | 汎用アプリアイコン |

オリジナルの男女人型 AI キャラ＋手帖／空吹き出しモチーフ（公式ロゴ・既存キャラ・画像内文字は含まない）。タイトル・説明・吹き出し文言は HTML / meta（`og:title` 等）側。再生成は `scripts/build-site-images.mjs`（要 `sharp` と文字なしソース JPEG）。

## TODO（未確認プレースホルダ）

公式・アフィの一次情報が揃うまで、次は仮のままです。

1. **公式プロダクトの正式名称**（「DMM キャラトーク」表記の確定）
2. **公式ベース URL**（現状: `https://example.com/dmm-charatalk-official`）
3. **アフィリエイト発行ドメイン／プログラム名**（全年齢用アカウントで新規発行）
4. **本番ドメイン**: `https://charatalk-techo.jp`（`VITE_SITE_ORIGIN` デフォルト）
5. **掲載キャラ**（現状は `sample-a` / `sample-b` のプレースホルダ。`affiliateUrl` 未設定）
6. **GSC 検証タグ**（新規プロパティ。既存サイトのタグ流用禁止）
7. 特商法の掲載粒度
8. `/diagnosis` の本実装（3問診断）

## アクセス解析（プライバシー）

本番では Vercel Web Analytics による**匿名のアクセス解析**のみを利用します。個人を特定するデータは集めず、Cookie も Analytics が使うもの以外は使いません（LP の `#about` にも同趣旨を記載）。

デプロイ後、Vercel プロジェクトダッシュボードの **Analytics** タブで Web Analytics を有効にしてください。コード側の `<Analytics />` だけではダッシュボードにデータが流れません。

## 制約

- 成人向け参照リポジトリの**パターンのみ**再利用。コピー・キャラ・提携先・画像・アフィ ID・GSC・本番オリジンは持ち込まない。
- 成人サイトとの相互リンク禁止。
- `.env` はコミットしない。
