import { chromium } from 'playwright-core'

const BASE = process.env.QA_BASE || 'http://127.0.0.1:5174'
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

for (const [name, route, width, height, selector] of [
  ['current-home-390', '/', 390, 844, '.testimonials'],
  ['current-home-1440', '/', 1440, 900, '.testimonials'],
  ['current-about-presence-390', '/about', 390, 844, '#about-presence-title'],
  ['current-about-presence-1440', '/about', 1440, 900, '#about-presence-title'],
  ['current-study-support-390', '/study-abroad', 390, 844, '#study-support-title'],
  ['current-contact-390', '/contact', 390, 844, null],
  ['current-not-found-1440', '/missing-page', 1440, 900, null],
  ['current-home-top-390', '/', 390, 844, null],
  ['current-home-top-1440', '/', 1440, 900, null],
]) {
  const context = await browser.newContext({ viewport: { width, height } })
  const page = await context.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('#main')
  if (selector) {
    await page.locator(selector).scrollIntoViewIfNeeded()
    await page.waitForTimeout(500)
  }
  await page.screenshot({ path: `.qa/${name}.png` })
  await context.close()
}

await browser.close()
