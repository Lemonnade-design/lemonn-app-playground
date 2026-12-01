#!/usr/bin/env node
// US logos — full-colour brand marks for the US stocks in src/shared/assets/us-logos. Each symbol is looked up
// on TradingView's public symbol search (its US primary listing gives a `logoid`), and the logo SVG — the mark on its
// brand colour, square, edge to edge (Uber on black, Visa on blue) — is saved as `<SYMBOL>.svg` next to the old PNG.
// src/shared/data/usStocks.ts prefers the SVG, so the L3 Avatar shows a filled circle instead of a white mark on grey.
//
//   node scripts/us-logos.mjs            (about 20 s; asks one symbol at a time)
//   node scripts/us-logos.mjs AAPL NVDA  (only these — also adds a logo for a symbol that has none yet)
//
// A symbol with no TradingView logo keeps its PNG. ETFs are left out on purpose (their screens show the fund's own marks). Logos are the companies' trademarks, here for the prototype.
import { readdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dir = resolve(root, 'src/shared/assets/us-logos')
const symbols = process.argv.length > 2
  ? process.argv.slice(2)
  : readdirSync(dir).filter((f) => f.endsWith('.png')).map((f) => f.slice(0, -4)).sort()

const HEADERS = { 'User-Agent': 'Mozilla/5.0', Origin: 'https://www.tradingview.com' }
const US = new Set(['NASDAQ', 'NYSE', 'AMEX', 'NYSE ARCA', 'CBOE', 'BATS'])
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function logoId(symbol) {
  const url = `https://symbol-search.tradingview.com/symbol_search/v3/?text=${encodeURIComponent(symbol)}&hl=0&lang=en&domain=production`
  const res = await fetch(url, { headers: HEADERS })
  if (!res.ok) throw new Error(`search ${res.status}`)
  const found = (await res.json()).symbols ?? []
  const exact = found.filter((s) => s.symbol === symbol && s.country === 'US' && s.logoid)
  const best = exact.find((s) => s.is_primary_listing && US.has(s.exchange)) ?? exact.find((s) => US.has(s.exchange)) ?? exact[0]
  if (!best) throw new Error('no logo')
  return best.logoid
}

const failed = []
for (const symbol of symbols) {
  try {
    const id = await logoId(symbol)
    const res = await fetch(`https://s3-symbol-logo.tradingview.com/${id}--big.svg`, { headers: HEADERS })
    if (!res.ok) throw new Error(`logo ${res.status}`)
    const svg = await res.text()
    if (!svg.includes('<svg')) throw new Error('not an svg')
    writeFileSync(resolve(dir, `${symbol}.svg`), svg)
    process.stdout.write('.')
  } catch (e) {
    failed.push(`${symbol} (${e.message})`)
    process.stdout.write('x')
  }
  await sleep(250)
}
console.log(`\n${symbols.length - failed.length}/${symbols.length} logos → src/shared/assets/us-logos/*.svg`)
if (failed.length) console.log('Kept the PNG:', failed.join(', '))
