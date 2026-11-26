import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

await mkdir('.qa/final', { recursive: true })

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 1,
})
const page = await context.newPage()
const errors = []
page.on('pageerror', (error) => errors.push(error.message))
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})

await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
await page.waitForTimeout(1100)
await page.screenshot({ path: '.qa/final/hero-390.png' })

await page.locator('.gallery-section').scrollIntoViewIfNeeded()
await page.waitForTimeout(900)
await page.screenshot({ path: '.qa/final/gallery-390.png' })

await page.locator('.gallery-item__trigger').nth(1).click()
await page.waitForTimeout(500)
await page.screenshot({ path: '.qa/final/lightbox-390.png' })
await page.keyboard.press('Escape')
await page.waitForTimeout(400)

await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
await page.locator('.service-card').first().scrollIntoViewIfNeeded()
await page.waitForTimeout(900)
await page.screenshot({ path: '.qa/final/home-services-390.png' })

await page.goto('http://127.0.0.1:5173/edaura-plus', { waitUntil: 'networkidle' })
await page.locator('.service-row').first().scrollIntoViewIfNeeded()
await page.waitForTimeout(900)
await page.screenshot({ path: '.qa/final/plus-services-390.png' })

// Reduced motion: content must be visible without scroll-triggered animation.
const reduced = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})
const reducedPage = await reduced.newPage()
const reducedErrors = []
reducedPage.on('pageerror', (error) => reducedErrors.push(error.message))
await reducedPage.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
await reducedPage.waitForTimeout(700)
const reducedHidden = await reducedPage.evaluate(() => {
  return Array.from(document.querySelectorAll('#main h1, #main h2, #main p, #main img, .line-inner'))
    .filter((el) => {
      const style = getComputedStyle(el)
      const rect = el.getBoundingClientRect()
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && Number(style.opacity) < 0.9
    })
    .length
})
const reducedHtmlClass = await reducedPage.evaluate(() => document.documentElement.className)
console.log(JSON.stringify({ errors, reducedHidden, reducedHtmlClass, reducedErrors }))
await browser.close()
