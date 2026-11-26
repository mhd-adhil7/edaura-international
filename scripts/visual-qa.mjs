import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

const BASE = process.env.QA_BASE || 'http://127.0.0.1:5173'
const OUT = '.qa/sections'
const routes = [
  ['home', '/'],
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

await mkdir(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

for (const [device, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
]) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })

  for (const [name, route] of routes) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
    await page.waitForSelector('#main')
    await page.addStyleTag({
      content: '.site-header, .skip-link { display: none !important; }',
    })
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8)
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((resolve) => setTimeout(resolve, 70))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(400)

    const sections = await page.$$('#main > *, .site-footer')
    let index = 0
    for (const section of sections) {
      index += 1
      const label = await section.evaluate((el) => {
        const heading = el.querySelector('h1, h2, h3')
        const text = heading?.textContent?.replace(/\s+/g, ' ').trim() || el.className || ''
        return text.slice(0, 42)
      })
      await section.scrollIntoViewIfNeeded()
      await page.waitForTimeout(120)
      await section.screenshot({
        path: `${OUT}/${name}-${device}-${String(index).padStart(2, '0')}.png`,
      })
      console.log(`${device} ${name} ${index}: ${label}`)
    }
  }

  await context.close()
}

await browser.close()
