import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DRAWING_VIEW_BOX, drawings } from '../lib/brand/drawings.ts'
import { MARK_POINTS, MARK_VIEW_BOX } from '../lib/brand/mark.ts'
import { PROFILE_RIDGE, PROFILE_VIEW_BOX } from '../lib/brand/profile.ts'
import { drawingMarkup } from './drawing-markup.mjs'
import { markPaths } from './mark-markup.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'brand')
const themes = {
  light: { ink: '#171717', paper: '#ffffff' },
  dark: { ink: '#fafafa', paper: '#1a1a1a' },
}

const svg = (viewBox, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${content}</svg>\n`

await mkdir(outDir, { recursive: true })
await copyFile(
  join(root, 'public/brand/contours.svg'),
  join(outDir, 'terrain.svg')
)
await copyFile(
  join(root, 'public/brand/relief.svg'),
  join(outDir, 'relief-dark.svg')
)

for (const [theme, colors] of Object.entries(themes)) {
  const drawingsDir = join(outDir, 'instruments', theme)
  await mkdir(drawingsDir, { recursive: true })
  for (const variant of Object.keys(MARK_POINTS)) {
    const suffix = variant === 'brand' ? theme : `${variant}-${theme}`
    await writeFile(
      join(outDir, `mark-${suffix}.svg`),
      svg(MARK_VIEW_BOX, markPaths({ variant, ink: colors.ink }))
    )
  }
  await writeFile(
    join(outDir, `profile-${theme}.svg`),
    svg(
      PROFILE_VIEW_BOX,
      `<path fill="none" stroke="${colors.ink}" stroke-width="1.5" d="${PROFILE_RIDGE}"/>`
    )
  )
  for (const [id, strokes] of Object.entries(drawings)) {
    await writeFile(
      join(drawingsDir, `${id}.svg`),
      svg(DRAWING_VIEW_BOX, drawingMarkup(strokes, colors))
    )
  }
}

console.log(`Wrote ${outDir}`)
