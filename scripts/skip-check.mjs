import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })

const read = () =>
  page.evaluate(() => {
    const link = document.querySelector('.skip-link')
    const rect = link.getBoundingClientRect()
    return {
      active: document.activeElement?.tagName + '.' + (document.activeElement?.className || ''),
      transform: getComputedStyle(link).transform,
      top: Math.round(rect.top),
      bottom: Math.round(rect.bottom),
      focused: document.activeElement === link,
    }
  })

console.log('after load:', await read())
await page.evaluate(() => window.scrollTo(0, 2000))
await page.waitForTimeout(300)
console.log('after scroll:', await read())
const section = await page.$('.brands')
await section.scrollIntoViewIfNeeded()
await page.waitForTimeout(300)
console.log('after scrollIntoView:', await read())
await browser.close()
