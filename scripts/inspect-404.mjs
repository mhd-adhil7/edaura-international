import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/missing-page', { waitUntil: 'networkidle' })
const metrics = await page.evaluate(() => {
  const pick = (sel) => {
    const el = document.querySelector(sel)
    if (!el) return null
    const cs = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    return {
      sel,
      rect: { x: r.x, y: r.y, w: r.width, h: r.height },
      display: cs.display,
      maxWidth: cs.maxWidth,
      margin: cs.margin,
      padding: cs.padding,
      justifyContent: cs.justifyContent,
      alignItems: cs.alignItems,
    }
  }
  return [pick('.not-found'), pick('.not-found > .container'), pick('.not-found__inner')]
})
console.log(JSON.stringify(metrics, null, 2))
await browser.close()
