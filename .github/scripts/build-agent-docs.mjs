// Publishes the app for AI agents (a developer's Claude converting a flow to Flutter, iOS or web). Writes public/:
//   llms.txt                 index: what this is, how to convert, every flow with its links
//   CONVERT.md               the conversion guide (from docs/CONVERT.md)
//   flows/<id>.md            ONE self-contained file per flow: spec (README) + screen list + navigation + every source
//                            file of the flow + the shared files it uses
//   flows/<id>.json          the same screen list / navigation, machine-readable
//   screens.json             every screen by its code (id): flow, name, file, Figma, links — to find one from its id alone
// Run: npm run agent-docs (also before dev and build). Plain Node, no dependencies.
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, existsSync, copyFileSync } from 'node:fs'
import { dirname, join, relative, resolve } from 'node:path'
import { execFileSync } from 'node:child_process'
import { flowIndex } from './flow-index.mjs'

const root = resolve(import.meta.dirname, '..')
const flowsDir = join(root, 'src/flows')
const out = join(root, 'public')
const SITE = process.env.SITE_URL ?? 'https://lemonnade-design.github.io/lemonn-app-prototype/' // absolute base for links when known (e.g. the hosted prototype)
const rel = (p) => relative(root, p)
const files = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : [p] }).sort()
const lang = (f) => (f.endsWith('.json') ? 'json' : f.endsWith('.css') ? 'css' : f.endsWith('.md') ? 'md' : f.endsWith('.ts') ? 'ts' : 'tsx')
const read = (p) => readFileSync(p, 'utf8')
const pin = (() => { try { return execFileSync('git', ['-C', join(root, 'vendor/lemonnade'), 'rev-parse', '--short', 'HEAD'], { encoding: 'utf8' }).trim() } catch { return 'unknown' } })()

/** Screens of a flow, read statically from its index.tsx: id, name, figma node, note, and the go(...) targets. */
function screensOf(src) {
  const starts = [...src.matchAll(/\bid:\s*'([^']+)'/g)].filter((m) => /-\d/.test(m[1]))
  return starts.map((m, i) => {
    const block = src.slice(m.index, starts[i + 1]?.index ?? src.length)
    const field = (k) => block.match(new RegExp(`\\b${k}:\\s*'([^']*)'`))?.[1] ?? ''
    return { id: m[1], name: field('name'), figma: field('figma'), note: field('note'), goesTo: [...new Set([...block.matchAll(/\bgo\('([^']+)'\)/g)].map((g) => g[1]))] }
  })
}

/** Shared files a flow imports (src/shared/**), followed transitively. */
function sharedDeps(flowFiles) {
  const seen = new Set()
  const visit = (file) => {
    for (const m of read(file).matchAll(/from\s*['"](\.[^'"]+)['"]/g)) {
      const base = resolve(dirname(file), m[1])
      const hit = ['', '.tsx', '.ts', '.css', '/index.tsx', '/index.ts'].map((x) => base + x).find((p) => existsSync(p) && statSync(p).isFile())
      if (hit && rel(hit).startsWith('src/shared') && !seen.has(hit)) { seen.add(hit); visit(hit) }
    }
  }
  flowFiles.filter((f) => /\.tsx?$/.test(f)).forEach(visit)
  return [...seen].sort()
}

rmSync(join(out, 'flows'), { recursive: true, force: true })
mkdirSync(join(out, 'flows'), { recursive: true })
const registry = read(join(flowsDir, 'index.ts'))
const order = [...registry.matchAll(/from '\.\/([\w-]+)'/g)].map((m) => m[1]).filter((d) => existsSync(join(flowsDir, d, 'index.tsx')))
const index = []

for (const id of order) {
  const dir = join(flowsDir, id)
  const flowFiles = files(dir)
  const indexSrc = read(join(dir, 'index.tsx'))
  const title = indexSrc.match(/\btitle:\s*'([^']*)'/)?.[1] ?? id
  const description = indexSrc.match(/\bdescription:\s*'([^']*)'/)?.[1] ?? ''
  const figmaFile = indexSrc.match(/\bfigmaFile:\s*'([^']*)'/)?.[1] ?? ''
  const screens = screensOf(indexSrc)
  const shared = sharedDeps(flowFiles)
  const figmaLink = (node) => (figmaFile && node ? `https://www.figma.com/design/${figmaFile}/?node-id=${node.replace(':', '-')}` : '')

  writeFileSync(join(out, 'flows', `${id}.json`), JSON.stringify({
    id, title, description, designSystem: { name: 'Lemonnade V3 (L3)', commit: pin, docs: 'https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt' },
    prototype: { flow: `${SITE}#/${id}`, screen: `${SITE}#/<screen-id>` },
    screens: screens.map((s) => ({ ...s, figmaUrl: figmaLink(s.figma) })),
    files: flowFiles.map(rel), shared: shared.map(rel),
  }, null, 2) + '\n')

  const md = [
    `# Flow: ${title} (\`${id}\`)`, '',
    `> One self-contained file for converting this flow to another platform. Read ${SITE}CONVERT.md first. Design system: Lemonnade V3 @ \`${pin}\` (components, tokens and rules: https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt).`, '',
    description, '',
    `Prototype: ${SITE}#/${id} · machine-readable: ${SITE}flows/${id}.json`, '',
    '## Screens', '', '| Id | Screen | Figma | Taps go to | Note |', '|---|---|---|---|---|',
    ...screens.map((s) => `| \`${s.id}\` | ${s.name} | ${s.figma ? `[${s.figma}](${figmaLink(s.figma)})` : '—'} | ${s.goesTo.map((g) => `\`${g}\``).join(', ') || '—'} | ${s.note || ''} |`), '',
    '## Spec (README.md)', '', read(join(dir, 'README.md')).replace(/^# .*\n/, '').replace(/^(#+) /gm, '#$1 '), '',
    // CHECKLIST.md (optional): the details that are easy to miss, right after the spec, so an agent reads it before the code.
    ...(existsSync(join(dir, 'CHECKLIST.md')) ? ['## Build checklist (CHECKLIST.md) — tick every line', '', read(join(dir, 'CHECKLIST.md')).replace(/^# .*\n/, '').replace(/^(#+) /gm, '#$1 '), ''] : []),
    '## Source — this flow', '', ...flowFiles.filter((f) => !f.endsWith('README.md') && !f.endsWith('CHECKLIST.md')).flatMap((f) => [`### \`${rel(f)}\``, '', '```' + lang(f), read(f).trimEnd(), '```', '']),
    '## Source — shared app parts it uses', '', ...(shared.length ? shared.flatMap((f) => [`### \`${rel(f)}\``, '', '```' + lang(f), read(f).trimEnd(), '```', '']) : ['None.', '']),
  ].join('\n')
  writeFileSync(join(out, 'flows', `${id}.md`), md)
  index.push(`- [${title}](${SITE}flows/${id}.md): ${description} — ${screens.length} screens · [json](${SITE}flows/${id}.json) · [prototype](${SITE}#/${id})`)
}

copyFileSync(join(root, 'docs/CONVERT.md'), join(out, 'CONVERT.md'))
// Cross-flow feature guides (one topic across several flows), e.g. ILLIQUID contracts.
copyFileSync(join(root, 'docs/ILLIQUID.md'), join(out, 'ILLIQUID.md'))
// Every screen by its code: a developer (or their agent) given "stocks-50" finds the screen without following taps.
const all = await flowIndex()
writeFileSync(join(out, 'screens.json'), JSON.stringify({
  about: 'Every flow and screen of the app by its code. Flow code = folder (src/flows/<flow>); screen code = "<flow>-<number>", unique, never reused. The prototype opens a screen at #/<screen-code>; its flow doc is flows/<flow>.md.',
  flows: all.map((f) => ({ id: f.id, title: f.title, doc: `${SITE}flows/${f.id}.md`, prototype: `${SITE}#/${f.id}`, screens: f.screens.length })),
  screens: Object.fromEntries(all.flatMap((f) => f.screens.map((s) => [s.id, {
    flow: f.id, name: s.name, defined: s.defined, component: s.component || undefined, file: s.file || undefined,
    figma: s.figmaUrl || undefined, prototype: `${SITE}#/${s.id}`, doc: `${SITE}flows/${f.id}.md`, goesTo: s.goesTo.length ? s.goesTo : undefined, stateOf: s.stateOf || undefined,
  }]))),
}, null, 1) + '\n')

writeFileSync(join(out, 'llms.txt'), [
  '# Lemonn app · L3', '',
  `> The Lemonn trading app rebuilt flow by flow from the Figma designs with the Lemonnade V3 (L3) design system (@ \`${pin}\`). Each flow below is ONE self-contained markdown file — spec, screens, navigation and all its source — written so an AI agent can convert it to Flutter, iOS or web.`, '',
  `Start with [CONVERT.md](${SITE}CONVERT.md) (how to convert a flow), then open the flow you were given.`, '',
  '## Find a flow or screen by its code', '',
  'Every flow and screen has a code. A flow\'s code is its id (`stocks`, `login`); a screen\'s code is `<flow>-<number>` (`stocks-50`), unique in the app and never reused. The flow is everything before the last `-<number>`.', '',
  `- Look a code up in [screens.json](${SITE}screens.json): its flow, name, source file, component, Figma frame and links.`,
  `- Open it in the prototype: ${SITE}#/<code> (a screen) or ${SITE}#/<flow> (a flow). A link copied from the preview\'s Link chip (\`?exact&o=…#/<code>\`) also sets the prototype settings it was copied with.`,
  '- Its spec and source: the flow\'s file below (the Screens table lists every code).', '',
  '## Flows', '', ...index, '',
  '## Cross-flow features', '', `- [ILLIQUID contracts](${SITE}ILLIQUID.md): the rule, data flag, UI patterns and every place it appears (F&O option chain, asset page, Buy / Sell sheet, Gold Summary, Search).`, '',
  '## Design system', '', '- [Lemonnade V3 for agents](https://lemonnade-design.github.io/lemonnade-v3-docs/llms.txt): every component, prop, token and rule the flows use.', '',
].join('\n'))
console.log(`agent docs: ${order.length} flows, ${all.flatMap((f) => f.screens).length} screens → public/llms.txt, public/screens.json, public/flows/*.md|json, public/CONVERT.md`)
// Some app modules (loaded for the screen index) start timers: end here instead of waiting on them.
process.exit(0)
