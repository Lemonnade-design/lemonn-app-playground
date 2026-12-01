// Find a flow or screen by its code. Run:
//   npm run where stocks-50     a screen: its flow, name, file, component + props, Figma, links, who points at it
//   npm run where stocks        a flow: its folder, docs and screens
//   npm run where reliance f&o  anything else: screens whose id, name or note match
//   npm run where -- --unlinked screens nothing in the source points at (to link in the prototype)
import { flowIndex, unlinked } from './flow-index.mjs'

const SITE = process.env.SITE_URL ?? 'https://lemonnade-design.github.io/lemonn-app-prototype/'
const args = process.argv.slice(2)
const flows = await flowIndex()
const screens = flows.flatMap((f) => f.screens)

const showScreen = (s) => {
  console.log(`${s.id} · ${s.name}${s.hidden ? ' (hidden in the list)' : ''}`)
  console.log(`  flow       ${s.flow}  (src/flows/${s.flow}, spec src/flows/${s.flow}/README.md)`)
  console.log(`  defined    ${s.defined}`)
  console.log(`  component  ${s.component || '—'}  ${s.file}`)
  console.log(`  renders    ${s.render.length > 220 ? s.render.slice(0, 220) + '…' : s.render}`)
  if (s.figmaUrl) console.log(`  figma      ${s.figma}  ${s.figmaUrl}`)
  console.log(`  prototype  ${SITE}#/${s.id}   (local: http://localhost:5202/#/${s.id})`)
  console.log(`  agent doc  ${SITE}flows/${s.flow}.md`)
  if (s.note) console.log(`  note       ${s.note.replace(/\\'/g, "'")}`)
  console.log(`  goes to    ${s.goesTo.join(', ') || '— (or through a helper; see renders)'}`)
  if (s.stateOf) console.log(`  state of   ${s.stateOf} (a tab, filter, sheet or setting inside that screen)`)
  if (!s.stateOf && s.group) console.log(`  page       group '${s.group}' (one page in different states)`)
  console.log(`  from       ${s.from.length ? s.from.slice(0, 12).join('\n             ') + (s.from.length > 12 ? `\n             … ${s.from.length - 12} more` : '') : (s.stateOf || s.group ? '— (reached as a state, above)' : '— nothing in the source points here (unlinked?)')}`)
}

if (!args.length) {
  console.log('npm run where <screen-id | flow-id | words>   ·   npm run where -- --unlinked')
  for (const f of flows) console.log(`  ${f.id.padEnd(12)} ${f.title} — ${f.screens.length} screens (${f.screens[0]?.id} … ${f.screens.at(-1)?.id})`)
} else if (args[0] === '--unlinked') {
  const list = unlinked(flows)
  console.log(`${list.length} screens nothing in the source points at and not marked as a state (stateOf) of another screen:`)
  for (const s of list) console.log(`  ${s.id.padEnd(16)} ${s.name}   ${s.defined}`)
} else {
  const q = args.join(' ').trim()
  const screen = screens.find((s) => s.id === q)
  const flow = flows.find((f) => f.id === q)
  if (screen) showScreen(screen)
  else if (flow) {
    console.log(`${flow.id} · ${flow.title}`)
    console.log(`  folder     ${flow.folder}  (spec ${flow.folder}/README.md)`)
    console.log(`  prototype  ${SITE}#/${flow.id}   agent doc ${SITE}flows/${flow.id}.md`)
    for (const s of flow.screens) console.log(`  ${s.id.padEnd(16)} ${s.name}${s.hidden ? '  (hidden)' : ''}`)
  } else {
    const words = q.toLowerCase().split(/\s+/)
    const hits = screens.filter((s) => words.every((w) => `${s.id} ${s.name} ${s.note}`.toLowerCase().includes(w)))
    if (hits.length === 1) showScreen(hits[0])
    else if (hits.length) for (const s of hits.slice(0, 40)) console.log(`  ${s.id.padEnd(16)} ${s.name}`)
    else { console.log(`Nothing matches "${q}".`); process.exitCode = 1 }
  }
}

// Some app modules start timers when they load (price refresh, update check): end here instead of waiting on them.
process.exit(process.exitCode ?? 0)
