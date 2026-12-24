import { mkdir, readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const outDir = join(root, 'public/og')

const markSource = await readFile(
  join(root, 'components/brand/aib-mark.tsx'),
  'utf8'
)
const markPath = markSource.match(/MARK_PATH =\s*'([^']+)'/)[1]

async function dataUrl(path, type) {
  const file = await readFile(join(root, 'public', path))
  return `url("data:${type};base64,${file.toString('base64')}")`
}

const shade =
  'linear-gradient(90deg, rgb(0 0 0 / 0.8), rgb(0 0 0 / 0.66) 55%, rgb(0 0 0 / 0.1))'

const cards = [
  {
    name: 'hub',
    background: `${shade}, ${await dataUrl('photos/simi-valley-2003.jpg', 'image/jpeg')} 50% 70% / cover`,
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
    background: `${shade}, ${await dataUrl('photos/smoke-column-2013.jpg', 'image/jpeg')} 50% 62% / cover`,
    text: {
      it: ['AIB Camera', 'Ogni foto sa dove e quando è stata scattata'],
      en: ['AIB Camera', 'Every photo knows where and when it was taken'],
    },
  },
  {
    name: 'sitac',
    background: '#1c201b',
    contours: await dataUrl('brand/contours.svg', 'image/svg+xml'),
    text: {
      it: ['AIB SITAC', 'Mappa tattica condivisa per incendi boschivi'],
      en: ['AIB SITAC', 'A shared tactical map for wildfires'],
    },
  },
]

function cardHtml({ background, contours }, [title, lead]) {
  return `<!DOCTYPE html>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@500;700&display=block">
<style>
  body { margin: 0; width: 1200px; height: 630px; position: relative; color: #fff; font-family: Geist; background: ${background}; }
  .contours { position: absolute; inset: 0; background: #8d7d66; opacity: 0.6; mask: ${contours ?? 'none'} center / cover; }
  main { position: absolute; inset: 0; box-sizing: border-box; padding: 72px; display: flex; flex-direction: column; justify-content: space-between; }
  svg { height: 80px; align-self: start; }
  h1 { margin: 0; font-size: 88px; line-height: 1.02; letter-spacing: -0.045em; }
  p { margin: 24px 0 0; font-size: 34px; font-weight: 500; }
</style>
${contours ? '<div class="contours"></div>' : ''}
<main>
  <svg viewBox="162 332 701 360" fill="currentColor"><path fill-rule="evenodd" d="${markPath}"/></svg>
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
