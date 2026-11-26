import { chromium } from 'playwright-core'
import fs from 'node:fs'

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
})

const base = 'http://127.0.0.1:5173'
const tag = process.argv[2] || 'before'
const targets = process.argv[3] === 'all'
  ? [
      ['home', '/', 1440, 1000],
      ['home-mobile', '/', 390, 844],
      ['about', '/about', 1440, 1000],
      ['about-mobile', '/about', 390, 844],
      ['study-abroad', '/study-abroad', 1440, 1000],
      ['study-abroad-mobile', '/study-abroad', 390, 844],
      ['academy', '/academy', 1440, 1000],
      ['academy-mobile', '/academy', 390, 844],
      ['credit-transfer', '/credit-transfer', 1440, 1000],
      ['credit-transfer-mobile', '/credit-transfer', 390, 844],
      ['edaura-plus', '/edaura-plus', 1440, 1000],
      ['edaura-plus-mobile', '/edaura-plus', 390, 844],
      ['universities', '/universities', 1440, 1000],
      ['universities-mobile', '/universities', 390, 844],
      ['stories', '/stories', 1440, 1000],
      ['stories-mobile', '/stories', 390, 844],
      ['contact', '/contact', 1440, 1000],
      ['contact-mobile', '/contact', 390, 844],
    ]
  : [
      ['home', '/', 1440, 1000],
      ['home-mobile', '/', 390, 844],
    ]

fs.mkdirSync('.qa/audit', { recursive: true })

for (const [name, path, width, height] of targets) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  await page.goto(base + path, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    const step = Math.max(300, window.innerHeight * 0.7)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(900)
  await page.screenshot({
    path: `.qa/audit/${tag}-${name}.png`,
    fullPage: true,
    animations: 'disabled',
    timeout: 120000,
  })
  await context.close()
  console.log(`captured ${tag}-${name}`)
}

await browser.close()
