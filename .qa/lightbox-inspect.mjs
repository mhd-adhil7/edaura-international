import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 })
const page = await context.newPage()
await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
await page.locator('.gallery-section').scrollIntoViewIfNeeded()
await page.waitForTimeout(600)
await page.locator('.gallery-item__trigger').first().click()
await page.waitForTimeout(500)
const info = await page.evaluate(() => {
  const buttons = Array.from(document.querySelectorAll('.gallery-lightbox button')).map((b) => {
    const r = b.getBoundingClientRect()
    return {
      className: b.className,
      label: b.getAttribute('aria-label'),
      text: b.textContent,
      rect: { x: r.x, y: r.y, w: r.width, h: r.height },
      zIndex: getComputedStyle(b).zIndex,
      position: getComputedStyle(b).position,
    }
  })
  return {
    buttons,
    active: document.activeElement?.getAttribute('aria-label'),
    html: document.querySelector('.gallery-lightbox__panel')?.innerHTML.slice(0, 900),
  }
})
console.log(JSON.stringify(info, null, 2))
await page.screenshot({ path: '.qa/lightbox-mobile-2.png' })
await browser.close()
