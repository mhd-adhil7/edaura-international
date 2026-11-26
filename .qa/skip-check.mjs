import { chromium } from 'playwright-core'
const browser = await chromium.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: true })
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
const info = await page.evaluate(() => {
  const el = document.querySelector('.skip-link')
  const cs = getComputedStyle(el)
  const r = el.getBoundingClientRect()
  return { rect: { top: r.top, bottom: r.bottom, height: r.height }, transform: cs.transform, active: document.activeElement?.outerHTML?.slice(0, 80) }
})
console.log(info)
await page.screenshot({ path: '.qa/skip-check.png' })
await page.keyboard.press('Tab')
const focus = await page.evaluate(() => ({ active: document.activeElement?.className, rect: document.querySelector('.skip-link').getBoundingClientRect().toJSON() }))
console.log(focus)
await browser.close()
