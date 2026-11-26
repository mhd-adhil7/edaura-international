import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

const out = '.qa/premium-audit'
await mkdir(out, { recursive: true })

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

const widths = [
  { name: '1920', width: 1920, height: 1080 },
  { name: '1600', width: 1600, height: 1000 },
  { name: '1440', width: 1440, height: 900 },
  { name: '1280', width: 1280, height: 800 },
  { name: '1024', width: 1024, height: 900 },
  { name: '768', width: 768, height: 1024 },
  { name: '430', width: 430, height: 932 },
  { name: '390', width: 390, height: 844 },
  { name: '375', width: 375, height: 812 },
  { name: '360', width: 360, height: 800 },
]

async function settle(page) {
  await page.waitForLoadState('networkidle')
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.75)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 110))
    }
    window.scrollTo(0, document.body.scrollHeight)
    await new Promise((resolve) => setTimeout(resolve, 500))
    window.scrollTo(0, 0)
    await new Promise((resolve) => setTimeout(resolve, 500))
  })
}

for (const width of widths) {
  const context = await browser.newContext({ viewport: { width: width.width, height: width.height }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
  await settle(page)

  await page.screenshot({ path: `${out}/home-${width.name}-hero.png` })
  await page.locator('.gallery-section').scrollIntoViewIfNeeded()
  await page.waitForTimeout(500)
  await page.screenshot({ path: `${out}/home-${width.name}-gallery.png` })
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(300)

  await page.addStyleTag({ content: '.site-header{position:absolute !important}.skip-link{display:none !important}' })
  await page.screenshot({ path: `${out}/home-${width.name}-full.png`, fullPage: true })
  await context.close()
}

const pageRoutes = [
  ['about', '/about'],
  ['study-abroad', '/study-abroad'],
  ['academy', '/academy'],
  ['credit-transfer', '/credit-transfer'],
  ['edaura-plus', '/edaura-plus'],
  ['universities', '/universities'],
  ['stories', '/stories'],
  ['contact', '/contact'],
  ['not-found', '/missing-page'],
]

for (const viewport of [{ name: '1440', width: 1440, height: 900 }, { name: '390', width: 390, height: 844 }]) {
  const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, deviceScaleFactor: 1 })
  const page = await context.newPage()
  for (const [name, route] of pageRoutes) {
    await page.goto(`http://127.0.0.1:5173${route}`, { waitUntil: 'networkidle' })
    await settle(page)
    await page.addStyleTag({ content: '.site-header{position:absolute !important}.skip-link{display:none !important}' })
    await page.screenshot({ path: `${out}/${name}-${viewport.name}-full.png`, fullPage: true })
  }
  await context.close()
}

await browser.close()
console.log('screenshots complete')
