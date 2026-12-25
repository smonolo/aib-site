import { mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'
import { DRAWING_VIEW_BOX, drawings } from '../lib/brand/drawings.ts'
import { MARK_VIEW_BOX } from '../lib/brand/mark.ts'
import { drawingMarkup } from './drawing-markup.mjs'
import { markPaths } from './mark-markup.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public/og')

async function dataUrl(path, type) {
  const file = await readFile(join(root, 'public', path))
  return `url("data:${type};base64,${file.toString('base64')}")`
}

const contours = await dataUrl('brand/contours.svg', 'image/svg+xml')

const cards = [
  {
    name: 'hub',
    drawing: 'compass',
    text: {
      it: [
        'Fotografa il punto.<br>Condividi la mappa.',
        'Strumenti indipendenti per antincendio boschivo',
      ],
      en: [
        'Capture the point.<br>Share the map.',
        'Independent tools for wildfire response',
      ],
    },
  },
  {
    name: 'camera',
    drawing: 'bearing',
    text: {
      it: ['AIB Camera', 'Ogni foto sa dove e quando è stata scattata'],
      en: ['AIB Camera', 'Every photo knows where and when it was taken'],
    },
  },
  {
    name: 'sitac',
    drawing: 'perimeters',
    text: {
      it: ['AIB SITAC', 'Mappa tattica condivisa per incendi boschivi'],
      en: ['AIB SITAC', 'A shared tactical map for wildfires'],
    },
  },
]

function cardHtml({ name, drawing }, [title, lead]) {
  return `<!DOCTYPE html>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;700&display=block">
<style>
  body { margin: 0; width: 1200px; height: 630px; position: relative; color: #fff; font-family: Geist; background: #111; }
  .contours { position: absolute; inset: 0; background: #2e2e2e; mask: ${contours} center / cover; }
  main { position: absolute; inset: 0; box-sizing: border-box; padding: 72px; display: flex; flex-direction: column; justify-content: space-between; }
  .logo { display: flex; align-items: center; gap: 22px; font-size: 64px; line-height: 1; letter-spacing: -0.04em; }
  .logo svg { height: 68px; }
  .drawing { position: absolute; right: 24px; top: 28px; width: 620px; }
  h1 { margin: 0; font-size: 88px; line-height: 1.02; letter-spacing: -0.045em; }
  p { margin: 24px 0 0; font-size: 34px; font-weight: 500; }
</style>
<div class="contours"></div>
<svg class="drawing" viewBox="${DRAWING_VIEW_BOX}">${drawingMarkup(drawings[drawing], { ink: '#fafafa', paper: '#1a1a1a' })}</svg>
<main>
  <div class="logo"><svg viewBox="${MARK_VIEW_BOX}">${markPaths({ variant: name === 'hub' ? 'brand' : name, ink: '#fff' })}</svg><span>Open<b>AIB</b></span></div>
  <div><h1>${title}</h1><p>${lead}</p></div>
</main>`
}

await mkdir(outDir, { recursive: true })
const browser = await puppeteer.launch({
  executablePath: process.env.PUPPETEER_EXECUTABLE_PATH,
})

async function writeCard(card, locale) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630 })
  await page.setContent(cardHtml(card, card.text[locale]), {
    waitUntil: 'load',
  })
  await page.evaluate(() => document.fonts.ready.then(() => undefined))
  const path = join(outDir, `${card.name}-${locale}.jpg`)
  await page.screenshot({ path, type: 'jpeg', quality: 84 })
  await page.close()
  console.log(`Wrote ${path}`)
}

try {
  for (const card of cards) {
    await writeCard(card, 'it')
    await writeCard(card, 'en')
  }
} finally {
  await browser.close()
}
