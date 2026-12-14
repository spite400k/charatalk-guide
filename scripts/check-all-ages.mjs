#!/usr/bin/env node
/**
 * 成人向けサイトの標識がリポジトリに混入していないか検査する。
 * マーカー文字列は断片結合で定義し、このファイル自体の自己一致を避ける。
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

/** プロジェクトルート（npm scripts / vitest は cwd 基準） */
function resolveRoot() {
  try {
    if (typeof import.meta.url === 'string' && import.meta.url.startsWith('file:')) {
      return join(dirname(fileURLToPath(import.meta.url)), '..')
    }
  } catch {
    // vitest 等で file URL でない場合は cwd
  }
  return process.cwd()
}

const root = resolveRoot()

/** @returns {string[]} */
export function forbiddenMarkers() {
  return [
    ['f', 'anza'].join(''),
    ['al.', 'f', 'anza', '.co.jp'].join(''),
    ['adult', 'select', 'l'].join(''),
    ['18', '歳'].join(''),
    ['chara', '-chat-', 'six'].join(''),
  ]
}

const SKIP_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  'dist-ssr',
  'coverage',
  '.venv',
])

const SKIP_FILES = new Set([
  'check-all-ages.mjs',
  'all-ages-guard.test.ts',
])

const TEXT_EXT = new Set([
  '.ts',
  '.tsx',
  '.js',
  '.mjs',
  '.cjs',
  '.json',
  '.md',
  '.mdc',
  '.html',
  '.css',
  '.svg',
  '.txt',
  '.yml',
  '.yaml',
  '.toml',
  '.example',
  '.ignore',
])

/**
 * @param {string} dir
 * @param {string[]} out
 */
function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue
    const full = join(dir, name)
    const st = statSync(full)
    if (st.isDirectory()) {
      walk(full, out)
      continue
    }
    if (SKIP_FILES.has(name)) continue
    const lower = name.toLowerCase()
    const dot = lower.lastIndexOf('.')
    const ext = dot >= 0 ? lower.slice(dot) : ''
    if (!TEXT_EXT.has(ext) && name !== 'README' && !name.startsWith('.')) {
      continue
    }
    out.push(full)
  }
}

/**
 * @param {string} [base]
 * @returns {{ ok: boolean, hits: { file: string, marker: string }[] }}
 */
export function scanRepo(base = root) {
  const markers = forbiddenMarkers()
  const files = []
  walk(base, files)
  /** @type {{ file: string, marker: string }[]} */
  const hits = []
  for (const file of files) {
    let text
    try {
      text = readFileSync(file, 'utf8')
    } catch {
      continue
    }
    const lower = text.toLowerCase()
    for (const marker of markers) {
      const needle = marker.toLowerCase()
      if (lower.includes(needle) || text.includes(marker)) {
        hits.push({ file: relative(base, file), marker })
      }
    }
  }
  return { ok: hits.length === 0, hits }
}

function isExecutedDirectly() {
  const entry = process.argv[1]
  if (!entry) return false
  try {
    if (typeof import.meta.url === 'string' && import.meta.url.startsWith('file:')) {
      return fileURLToPath(import.meta.url) === entry
    }
  } catch {
    return false
  }
  return entry.endsWith('check-all-ages.mjs')
}

if (isExecutedDirectly()) {
  const result = scanRepo()
  if (!result.ok) {
    console.error('Adult / cross-site markers found:')
    for (const hit of result.hits) {
      console.error(`  ${hit.file}: ${hit.marker}`)
    }
    process.exit(1)
  }
  console.log('All-ages guard: no forbidden markers found.')
}
