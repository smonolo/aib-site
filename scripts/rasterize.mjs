import puppeteer from 'puppeteer'

export const launchBrowser = () =>
  puppeteer.launch({ executablePath: process.env.PUPPETEER_EXECUTABLE_PATH })

export async function rasterize(browser, markup, width, height = width) {
  const page = await browser.newPage()
  await page.setViewport({ width, height })
  await page.setContent(
    `<!DOCTYPE html><style>body{margin:0}svg{display:block;width:100vw}</style>${markup}`
  )
  const png = await page.screenshot({ type: 'png', omitBackground: true })
  await page.close()
  return Buffer.from(png)
}
