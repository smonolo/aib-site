import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { tileMarkup } from './mark-markup.mjs'
import { launchBrowser, rasterize } from './rasterize.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const iconsDir = join(root, 'brand/icons')
const publicDir = join(root, 'public/brand')
const FAVICON_SIZES = [16, 32, 48]

function icoFile(images) {
  const header = Buffer.alloc(6 + images.length * 16)
  header.writeUInt16LE(1, 2)
  header.writeUInt16LE(images.length, 4)
  let offset = header.length
  images.forEach(({ size, png }, index) => {
    const entry = 6 + index * 16
    header.writeUInt8(size, entry)
    header.writeUInt8(size, entry + 1)
    header.writeUInt16LE(1, entry + 4)
    header.writeUInt16LE(32, entry + 6)
    header.writeUInt32LE(png.length, entry + 8)
    header.writeUInt32LE(offset, entry + 12)
    offset += png.length
  })
  return Buffer.concat([header, ...images.map(({ png }) => png)])
}

await mkdir(iconsDir, { recursive: true })
await mkdir(publicDir, { recursive: true })
const browser = await launchBrowser()

try {
  for (const variant of ['brand', 'camera', 'sitac']) {
    const markup = tileMarkup({ variant, size: 1024 })
    await writeFile(join(iconsDir, `${variant}.svg`), markup)
    await writeFile(
      join(iconsDir, `${variant}.png`),
      await rasterize(browser, markup, 1024)
    )
  }

  await writeFile(
    join(publicDir, 'apple-touch-icon.png'),
    await rasterize(browser, tileMarkup({ variant: 'brand', size: 180 }), 180)
  )

  const favicon = tileMarkup({
    variant: 'brand',
    size: 48,
    radius: 9,
    scale: 0.74,
  })
  await writeFile(join(publicDir, 'favicon.svg'), favicon)
  const images = []
  for (const size of FAVICON_SIZES) {
    images.push({ size, png: await rasterize(browser, favicon, size) })
  }
  await writeFile(join(root, 'app/favicon.ico'), icoFile(images))
} finally {
  await browser.close()
}

console.log(`Wrote ${iconsDir} and the site icons`)
