#!/usr/bin/env node
/**
 * One-shot: optimize site images from generated JPG sources.
 *
 *   ARTIFACTS_DIR=/path/to/jpgs node scripts/build-site-images.mjs
 *
 * Expects in ARTIFACTS_DIR: og-base.jpg, hero-notebook.jpg, icon-notebook.jpg
 * Optional: OG_FONT / OG_FONT_BODY (TTF paths), MEDIA_OUT (copy destination)
 *
 * Requires: npm install --no-save sharp
 */
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const publicDir = join(root, 'public')
const artifacts = process.env.ARTIFACTS_DIR || join(root, 'tmp-images')
const mediaDir = process.env.MEDIA_OUT || ''
const fontBold = process.env.OG_FONT || '/tmp/ShipporiMincho-Bold.ttf'
const fontBody = process.env.OG_FONT_BODY || '/tmp/ZenMaruGothic-Bold.ttf'

mkdirSync(publicDir, { recursive: true })
if (mediaDir) mkdirSync(mediaDir, { recursive: true })

const BRAND = 'はじめてのキャラトーク手帖'
const SUB = '非公式ガイド｜DMM キャラトークの選び方'

function escapeXml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function publish(name) {
  if (!mediaDir) return
  copyFileSync(join(publicDir, name), join(mediaDir, name))
}

async function buildOg() {
  const withFonts = Buffer.from(`<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <style type="text/css">
      @font-face {
        font-family: 'ShipporiMinchoEmbed';
        src: url('file://${fontBold}');
        font-weight: 700;
      }
      @font-face {
        font-family: 'ZenMaruEmbed';
        src: url('file://${fontBody}');
        font-weight: 700;
      }
    </style>
    <linearGradient id="veil" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f7fbfc" stop-opacity="0.12"/>
      <stop offset="40%" stop-color="#f7fbfc" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="#e4eef1" stop-opacity="0.88"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#veil)"/>
  <rect x="64" y="392" width="1072" height="170" rx="28" fill="#ffffff" fill-opacity="0.82"/>
  <text x="600" y="472" text-anchor="middle"
    font-family="ShipporiMinchoEmbed, serif" font-size="50" font-weight="700"
    fill="#1c2a32">${escapeXml(BRAND)}</text>
  <text x="600" y="532" text-anchor="middle"
    font-family="ZenMaruEmbed, sans-serif" font-size="24" font-weight="700"
    fill="#1f6f7a">${escapeXml(SUB)}</text>
</svg>`)

  const baseRaster = await sharp(join(artifacts, 'og-base.jpg'))
    .resize(1200, 630, { fit: 'cover', position: 'centre' })
    .toBuffer()

  await sharp(baseRaster)
    .composite([
      { input: await sharp(withFonts).png().toBuffer(), top: 0, left: 0 },
    ])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(join(publicDir, 'og-default.jpg'))

  publish('og-default.jpg')
  console.log('og-default.jpg written')
}

async function buildHero() {
  const src = join(artifacts, 'hero-notebook.jpg')
  await sharp(src)
    .resize(1600, 900, { fit: 'cover', position: 'centre' })
    .webp({ quality: 78 })
    .toFile(join(publicDir, 'hero-notebook.webp'))
  await sharp(src)
    .resize(1600, 900, { fit: 'cover', position: 'centre' })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(join(publicDir, 'hero-notebook.jpg'))
  publish('hero-notebook.webp')
  publish('hero-notebook.jpg')
  console.log('hero-notebook.webp/jpg written')
}

async function buildIcons() {
  const src = join(artifacts, 'icon-notebook.jpg')
  await sharp(src)
    .resize(180, 180, { fit: 'cover', position: 'centre' })
    .png({ compressionLevel: 9 })
    .toFile(join(publicDir, 'apple-touch-icon.png'))
  await sharp(src)
    .resize(32, 32, { fit: 'cover', position: 'centre' })
    .png({ compressionLevel: 9 })
    .toFile(join(publicDir, 'favicon-32.png'))
  await sharp(src)
    .resize(192, 192, { fit: 'cover', position: 'centre' })
    .png({ compressionLevel: 9 })
    .toFile(join(publicDir, 'icon-192.png'))
  publish('apple-touch-icon.png')
  publish('favicon-32.png')
  publish('icon-192.png')
  console.log('icons written')
}

function writeFaviconSvg() {
  // Pair mark: two soft speech-bubble faces (original, no logos)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="${BRAND}">
  <rect width="64" height="64" rx="14" fill="#e8f3f5"/>
  <ellipse cx="24" cy="30" rx="14" ry="12" fill="#9fd0d6"/>
  <path d="M20 40l-2 6 8-4z" fill="#9fd0d6"/>
  <circle cx="20" cy="28" r="1.5" fill="#1c2a32"/>
  <circle cx="28" cy="28" r="1.5" fill="#1c2a32"/>
  <path d="M21 33c1.2 1.4 4.8 1.4 6 0" fill="none" stroke="#1c2a32" stroke-width="1.3" stroke-linecap="round"/>
  <ellipse cx="42" cy="34" rx="14" ry="12" fill="#f3d5c4"/>
  <path d="M46 44l2 6-8-4z" fill="#f3d5c4"/>
  <circle cx="38" cy="32" r="1.5" fill="#1c2a32"/>
  <circle cx="46" cy="32" r="1.5" fill="#1c2a32"/>
  <path d="M39 37c1.2 1.4 4.8 1.4 6 0" fill="none" stroke="#1c2a32" stroke-width="1.3" stroke-linecap="round"/>
</svg>
`
  writeFileSync(join(publicDir, 'favicon.svg'), svg, 'utf8')
  if (mediaDir) writeFileSync(join(mediaDir, 'favicon.svg'), svg, 'utf8')
  console.log('favicon.svg written')
}

function writeOgSvg() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" role="img" aria-label="${BRAND}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e8f3f5"/>
      <stop offset="100%" stop-color="#f3e8e0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <ellipse cx="360" cy="250" rx="90" ry="100" fill="#9fd0d6" fill-opacity="0.85"/>
  <ellipse cx="560" cy="250" rx="90" ry="100" fill="#f3d5c4" fill-opacity="0.9"/>
  <ellipse cx="780" cy="180" rx="90" ry="70" fill="#cfe6ea"/>
  <ellipse cx="900" cy="260" rx="80" ry="60" fill="#f3d5c4"/>
  <rect x="280" y="420" width="420" height="70" rx="12" fill="#1f6f7a" fill-opacity="0.2"/>
  <text x="120" y="560" font-family="Georgia, 'Hiragino Mincho ProN', serif" font-size="48" fill="#1c2a32">${escapeXml(BRAND)}</text>
</svg>
`
  writeFileSync(join(publicDir, 'og-default.svg'), svg, 'utf8')
  if (mediaDir) writeFileSync(join(mediaDir, 'og-default.svg'), svg, 'utf8')
  console.log('og-default.svg written')
}

writeFaviconSvg()
writeOgSvg()
await buildOg()
await buildHero()
await buildIcons()
console.log('Done.')
