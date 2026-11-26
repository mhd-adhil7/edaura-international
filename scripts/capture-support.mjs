import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto('http://127.0.0.1:5173/study-abroad', { waitUntil: 'networkidle' })
await page.locator('#study-support-title').scrollIntoViewIfNeeded()
await page.waitForTimeout(500)
await page.screenshot({ path: '.qa/support-fresh.png' })
await browser.close()
