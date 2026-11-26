import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})
const page = await context.newPage()
await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
await page.waitForTimeout(900)
const hidden = await page.evaluate(() => {
  return Array.from(document.querySelectorAll('#main h1, #main h2, #main p, #main img, .line-inner'))
    .filter((el) => {
      const style = getComputedStyle(el)
      const rect = el.getBoundingClientRect()
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && Number(style.opacity) < 0.9
    })
    .map((el) => ({
      tag: el.tagName.toLowerCase(),
      cls: el.className?.toString?.().slice(0, 80) || '',
      opacity: getComputedStyle(el).opacity,
      rect: el.getBoundingClientRect().toJSON(),
      text: el.textContent?.replace(/\s+/g, ' ').trim().slice(0, 80) || '',
      parent: el.parentElement?.className?.toString?.().slice(0, 80) || '',
    }))
})
console.log(JSON.stringify(hidden, null, 2))
await browser.close()
