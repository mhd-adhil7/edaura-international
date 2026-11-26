import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
const page = await context.newPage()
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto('http://127.0.0.1:5173/academy', { waitUntil: 'networkidle' })
await page.waitForSelector('#main')

const readState = () =>
  page.evaluate(() => {
    const el = document.querySelector('.skip-link')
    const cs = getComputedStyle(el)
    return {
      transform: cs.transform,
      active: document.activeElement?.tagName,
      scrollY: window.scrollY,
      top: el.getBoundingClientRect().top,
    }
  })

console.log('top', await readState())
await page.screenshot({ path: '.qa/viewport-academy-top.png' })

await page.evaluate(() => window.scrollTo(0, 1200))
await page.waitForTimeout(300)
console.log('mid', await readState())
await page.screenshot({ path: '.qa/viewport-academy-mid.png' })

await browser.close()
