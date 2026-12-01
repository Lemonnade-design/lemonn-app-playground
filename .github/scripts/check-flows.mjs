// Keeps every flow a self-contained, shareable folder. Run: npm run check:flows (also runs before build).
//  - each src/flows/<id>/ has README.md (the spec developers read) and index.tsx (the Flow)
//  - a flow imports only from itself, src/shared, src/flows/types and @l3 — never from another flow
//  - every screen id (ids with a number: 'kyc-04') starts with "<flow-id>-"; section ids are free
//  - every flow folder is registered in src/flows/index.ts
//  - every screen id is unique in the app (it's the screen's code: `npm run where <id>`, the preview's chips, links)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, relative, resolve, dirname, sep } from 'node:path'

const root = resolve(import.meta.dirname, '..')
const flowsDir = join(root, 'src/flows')
const errors = []
const files = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? files(p) : [p] })

const registry = readFileSync(join(flowsDir, 'index.ts'), 'utf8')
const flowIds = readdirSync(flowsDir).filter((d) => statSync(join(flowsDir, d)).isDirectory() && !d.startsWith('_'))

for (const id of flowIds) {
  const dir = join(flowsDir, id)
  for (const must of ['README.md', 'index.tsx']) if (!existsSync(join(dir, must))) errors.push(`${id}: missing ${must}`)
  if (!new RegExp(`from '\\./${id}'`).test(registry)) errors.push(`${id}: not registered in src/flows/index.ts`)
  for (const file of files(dir).filter((f) => /\.(tsx?|css)$/.test(f))) {
    const src = readFileSync(file, 'utf8')
    for (const m of src.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
      const spec = m[1]
      if (!spec.startsWith('.')) continue // @l3/…, react
      const target = relative(flowsDir, resolve(dirname(file), spec))
      const top = target.split(sep)[0]
      if (target.startsWith('..')) {
        if (!relative(root, resolve(dirname(file), spec)).startsWith(join('src', 'shared'))) errors.push(`${relative(root, file)}: imports ${spec} — only src/shared, @l3 and its own folder are allowed`)
      } else if (top !== id && top !== 'types') errors.push(`${relative(root, file)}: imports another flow (${spec}) — move shared code to src/shared`)
    }
  }
  const index = existsSync(join(dir, 'index.tsx')) ? readFileSync(join(dir, 'index.tsx'), 'utf8') : ''
  for (const m of index.matchAll(/\bid:\s*'([^']+)'/g)) if (/\d/.test(m[1]) && m[1] !== id && !m[1].startsWith(id + '-')) errors.push(`${id}: screen id "${m[1]}" must start with "${id}-"`)
}

// A screen's id is its code — written once, never shared with another screen.
const defined = new Map()
for (const id of flowIds) for (const file of files(join(flowsDir, id)).filter((f) => /\.tsx?$/.test(f))) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const m of line.matchAll(/\bid:\s*['"]([a-z][\w-]*-\d+)['"]/g)) {
      if (!flowIds.some((f) => m[1].startsWith(f + '-'))) continue
      const at = `${relative(root, file)}:${i + 1}`
      if (defined.has(m[1])) errors.push(`screen id "${m[1]}" is used twice (${defined.get(m[1])}, ${at}) — give the new screen the next free number`)
      else defined.set(m[1], at)
    }
  })
}

if (errors.length) { console.error('✗ flows:\n  ' + errors.join('\n  ')); process.exit(1) }
console.log(`✓ flows: ${flowIds.length} self-contained (${flowIds.join(', ')})`)
