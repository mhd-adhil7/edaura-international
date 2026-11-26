import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

const widths = [360, 375, 430, 768]
await mkdir('.qa/responsive', { recursive: true })

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

for (const width of widths) {
  const context = await browser.newContext({
    viewport: { width, height: width < 768 ? 844 : 1024 },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })

  await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
  await page.waitForTimeout(900)
  await page.screenshot({ path: `.qa/responsive/hero-${width}.png` })

  await page.locator('.gallery-section').scrollIntoViewIfNeeded()
  await page.waitForTimeout(1000)
  await page.screenshot({ path: `.qa/responsive/gallery-${width}.png` })

  if (width < 768) {
    await page.locator('.menu-toggle').click()
    await page.waitForTimeout(500)
    await page.screenshot({ path: `.qa/responsive/menu-${width}.png` })
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
  }

  const metrics = await page.evaluate(() => {
    const g = document.querySelector('.gallery-grid')
    return {
      galleryColumns: getComputedStyle(g).gridTemplateColumns,
      galleryWidth: g.getBoundingClientRect().width,
      viewport: window.innerWidth,
      overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) - window.innerWidth,
      galleryItemWidths: Array.from(document.querySelectorAll('.gallery-item')).map(
        (el) => Math.round(el.getBoundingClientRect().width),
      ),
    }
  })
  console.log(width, metrics, errors.length ? errors : 'no errors')
  await context.close()
}

await browser.close()
