// Every flow and screen of the app, read statically from the source (no build): the index behind `npm run where`, the
// agent docs' screens.json and the unlinked-screens report. Plain Node, no dependencies.
//
// Codes: a flow's id is its folder ('stocks'); a screen's id is '<flow-id>-<number>' ('stocks-50'), unique in the app,
// never renumbered or reused (old links and notes keep pointing at the same screen).
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, resolve, dirname } from 'node:path'

export const root = resolve(import.meta.dirname, '..')
const flowsDir = join(root, 'src/flows')
export const rel = (p) => relative(root, p)
const read = (p) => readFileSync(p, 'utf8')
const files = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : [p] }).sort()
const lineAt = (src, index) => src.slice(0, index).split('\n').length

/** Flows in app order (as registered in src/flows/index.ts). */
export function flowOrder() {
  const registry = read(join(flowsDir, 'index.ts'))
  return [...registry.matchAll(/from '\.\/([\w-]+)'/g)].map((m) => m[1]).filter((d) => existsSync(join(flowsDir, d, 'index.tsx')))
}

/** A flow's screens from its index.tsx: id, name, figma node, note, hidden, line, the JSX it renders and its go(...) targets. */
export function screensOf(src) {
  const starts = [...src.matchAll(/\bid:\s*'([^']+)'/g)].filter((m) => /-\d/.test(m[1]))
  return starts.map((m, i) => {
    const block = src.slice(m.index, starts[i + 1]?.index ?? src.length)
    const field = (k) => block.match(new RegExp(`\\b${k}:\\s*'((?:[^'\\\\]|\\\\.)*)'`))?.[1] ?? ''
    // The JSX after `render: (go) =>`, without the entry's closing brace / the next entry's opening and any comments between.
    const render = (block.match(/\brender:\s*\([^)]*\)\s*=>\s*([\s\S]*)$/)?.[1] ?? '')
      .split('\n').filter((l) => !/^\s*\/\//.test(l)).join('\n')
      .replace(/\n\s*\][\s\S]*$/, '') // the last screen: the rest of the file
      .replace(/\s*\{\s*$/, '').replace(/\s*\}\s*,?\s*$/, '') // the next entry's `{`, this entry's `},`
      .replace(/\s+/g, ' ').trim()
    return {
      id: m[1], name: field('name'), figma: field('figma'), note: field('note'), hidden: /\bhidden:\s*true/.test(block),
      line: lineAt(src, m.index), render,
      component: render.match(/^<\s*([A-Z][\w.]*)/)?.[1] ?? '',
      goesTo: [...new Set([...render.matchAll(/['"]([a-z][\w-]*-\d+)['"]/g)].map((g) => g[1]))],
    }
  })
}

/** Where a component used in a flow's index.tsx lives (its import). */
function componentFile(indexFile, src, name) {
  if (!name) return ''
  const imp = src.match(new RegExp(`import\\s*\\{[^}]*\\b${name.split('.')[0]}\\b[^}]*\\}\\s*from\\s*'([^']+)'`))
  if (!imp) return rel(indexFile)
  const base = resolve(dirname(indexFile), imp[1])
  const hit = ['.tsx', '.ts', '/index.tsx', '/index.ts', ''].map((x) => base + x).find((p) => existsSync(p) && statSync(p).isFile())
  return hit ? rel(hit) : imp[1]
}

/**
 * The app's real flow registry (src/flows/index.ts), loaded through Vite without a browser — so screens a flow builds in
 * code (`...baskets.map(…)`) are there too. Falls back to reading the source when it can't load (then generated
 * screens are missing, and it says so).
 */
async function loadRegistry() {
  const store = new Map()
  const noop = () => {}
  const el = () => new Proxy({ style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false } }, { get: (t, k) => (k in t ? t[k] : noop) })
  // Browser stand-ins: a few modules read these when they load (nothing is rendered here).
  Object.assign(globalThis, {
    window: globalThis,
    location: new URL('http://localhost/'),
    localStorage: { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)), removeItem: (k) => store.delete(k) },
    sessionStorage: { getItem: () => null, setItem: noop, removeItem: noop },
    matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop }),
    addEventListener: noop, removeEventListener: noop, requestAnimationFrame: () => 0,
    document: { documentElement: el(), body: el(), head: el(), createElement: el, querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, removeEventListener: noop, visibilityState: 'visible' },
    HTMLElement: class {}, name: '',
  })
  const { createServer } = await import('vite')
  const server = await createServer({
    configFile: false, root, logLevel: 'silent', appType: 'custom',
    server: { middlewareMode: true, hmr: false, ws: false }, optimizeDeps: { noDiscovery: true, include: [] },
    resolve: { alias: { '@l3': join(root, 'vendor/lemonnade/src') } }, define: { __BUILD_ID__: '"index"' }, esbuild: { jsx: 'automatic' },
  })
  try {
    const m = await server.ssrLoadModule('/src/flows/index.ts')
    return m.flows.map((f) => ({ id: f.id, title: f.title, figmaFile: f.figmaFile, screens: f.screens.map((s) => ({ id: s.id, name: s.name, figma: s.figma, note: s.note ?? '', hidden: Boolean(s.hidden), section: s.section ?? '', group: s.group ?? '', over: s.over ?? '', stateOf: s.stateOf ?? '' })) }))
  } finally {
    await server.close()
  }
}

/** A screen written out in another file of its flow (e.g. us-stocks/registry.ts): that file and line. */
function definedElsewhere(texts, flowId, screenId) {
  const own = new RegExp(`\\bid:\\s*['"]${screenId}['"]`)
  for (const [f, text] of texts) {
    if (!rel(f).startsWith(`src/flows/${flowId}/`)) continue
    const i = text.split('\n').findIndex((line) => own.test(line))
    if (i >= 0) return `${rel(f)}:${i + 1}`
  }
}

/** Every flow with its screens; each screen with its file, component and where in the source it's referenced from. */
export async function flowIndex() {
  let registry
  try { registry = await loadRegistry() } catch (e) {
    console.warn(`flow index: couldn't load src/flows/index.ts (${e.message.split('\n')[0]}); reading the source instead — screens built in code are missing.`)
  }
  const sources = [...files(join(root, 'src/flows')), ...files(join(root, 'src/shared'))].filter((f) => /\.tsx?$/.test(f))
  const texts = sources.map((f) => [f, read(f)])
  const flows = flowOrder().map((id) => {
    const indexFile = join(flowsDir, id, 'index.tsx')
    const src = read(indexFile)
    const parsed = new Map(screensOf(src).map((s) => [s.id, s]))
    const live = registry?.find((f) => f.id === id)
    const title = live?.title ?? src.match(/\btitle:\s*'([^']*)'/)?.[1] ?? id
    const figmaFile = live?.figmaFile ?? src.match(/\bfigmaFile:\s*'([^']*)'/)?.[1] ?? ''
    const list = live?.screens ?? [...parsed.values()]
    const screens = list.map((s) => {
      const p = parsed.get(s.id)
      return {
        id: s.id, name: s.name, figma: s.figma, note: (s.note ?? '').replace(/\\'/g, "'"), hidden: s.hidden, flow: id, group: s.group ?? '', over: s.over ?? '', stateOf: s.stateOf ?? '',
        // A screen built in code (not written out in index.tsx) has no line, render or component of its own here.
        defined: p ? `${rel(indexFile)}:${p.line}` : definedElsewhere(texts, id, s.id) ?? `${rel(indexFile)} (built in code)`,
        render: p?.render ?? '', component: p?.component ?? '', file: p ? componentFile(indexFile, src, p.component) : '', goesTo: p?.goesTo ?? [],
        figmaUrl: figmaFile && s.figma ? `https://www.figma.com/design/${figmaFile}/?node-id=${s.figma.replace(':', '-')}` : '',
      }
    })
    return { id, title, folder: `src/flows/${id}`, figmaFile, screens }
  })
  // Who points at a screen: any quoted mention of its id in the app's source, other than where it's defined…
  for (const flow of flows) for (const s of flow.screens) {
    // …or of its Figma node: US Stocks taps go to a Figma frame, mapped to its screen (us-stocks/nav.tsx).
    const quoted = new RegExp(`['"\`](${s.id}${s.figma ? `|${s.figma}` : ''})['"\`]`)
    const own = new RegExp(`\\bid:\\s*['"]${s.id}['"]`)
    s.from = texts.flatMap(([f, text]) => text.split('\n').flatMap((line, i) => (quoted.test(line) && !own.test(line) ? [`${rel(f)}:${i + 1}`] : [])))
  }
  // …or a helper that builds the id at run time (`themeScreenId = (id) => \`stocks-${23 + …}\``, tapped as
  // `go(themeScreenId(id))`): every screen built in code from that number on is pointed at by those taps.
  const helpers = texts.flatMap(([, text]) => [...text.matchAll(/export const (\w+) = \([^)]*\) => `([\w-]+)-\$\{(\d+) \+/g)]
    .map((m) => ({ name: m[1], prefix: m[2], base: Number(m[3]) })))
  for (const h of helpers) {
    const calls = texts.flatMap(([f, text]) => text.split('\n').flatMap((line, i) => (line.includes(`go(${h.name}(`) ? [`${rel(f)}:${i + 1}`] : [])))
    for (const flow of flows) for (const s of flow.screens) {
      const n = Number(s.id.slice(h.prefix.length + 1))
      if (!s.from.length && s.id.startsWith(`${h.prefix}-`) && n >= h.base && s.defined.endsWith('(built in code)')) s.from = calls
    }
  }
  return flows
}

/** Reached without a tap of its own: a state of another screen (`stateOf`), or one page (`group`) with a reached screen. */
export const reachedAsState = (flow, s) => Boolean(s.stateOf) || Boolean(s.group && flow.screens.some((o) => o !== s && o.group === s.group && o.from.length))

/**
 * Screens nothing points at — no tap, link or list in the source names them, and they aren't marked as a state of
 * another screen (the first screen of a flow is reached from the flow itself).
 */
export const unlinked = (flows) => flows.flatMap((f) => f.screens.filter((s, i) => i > 0 && !s.from.length && !reachedAsState(f, s)))
