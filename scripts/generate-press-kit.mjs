import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MARK_POINTS, MARK_VIEW_BOX } from '../lib/brand/mark.ts'
import { neutralPalette } from '../lib/brand/palette.ts'
import {
  LOGO_MARK_TRANSFORM,
  LOGO_VIEW_BOX,
  WORDMARK_PATH,
} from '../lib/brand/wordmark.ts'
import { markPaths } from './mark-markup.mjs'
import { launchBrowser, rasterize } from './rasterize.mjs'
import { zipFile } from './zip-file.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public/press')
const folder = 'openaib-press-kit'
const inks = {
  black: neutralPalette.text.light,
  white: neutralPalette.text.dark,
}

const artwork = Object.entries(inks).flatMap(([color, ink]) => [
  {
    path: `logo/openaib-logo-${color}`,
    viewBox: LOGO_VIEW_BOX,
    width: 2400,
    content: `<g transform="${LOGO_MARK_TRANSFORM}">${markPaths({ ink })}</g><path fill="${ink}" d="${WORDMARK_PATH}"/>`,
  },
  ...Object.keys(MARK_POINTS).map(variant => ({
    path: `marks/${variant}-mark-${color}`,
    viewBox: MARK_VIEW_BOX,
    width: 1024,
    content: markPaths({ variant, ink }),
  })),
])

const files = []
for (const name of ['LEGGIMI.txt', 'README.txt']) {
  files.push([
    `${folder}/${name}`,
    await readFile(join(root, 'content/press', name)),
  ])
}

const browser = await launchBrowser()
try {
  for (const { path, viewBox, width, content } of artwork) {
    const [, , boxWidth, boxHeight] = viewBox.split(' ').map(Number)
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">${content}</svg>\n`
    const height = Math.ceil((width * boxHeight) / boxWidth)
    files.push([`${folder}/${path}.svg`, svg])
    files.push([
      `${folder}/${path}.png`,
      await rasterize(browser, svg, width, height),
    ])
  }
} finally {
  await browser.close()
}

for (const name of (await readdir(join(root, 'public/og'))).sort()) {
  files.push([
    `${folder}/images/${name}`,
    await readFile(join(root, 'public/og', name)),
  ])
}

await mkdir(outDir, { recursive: true })
const output = join(outDir, `${folder}.zip`)
await writeFile(output, zipFile(files))
console.log(`Wrote ${output}`)
