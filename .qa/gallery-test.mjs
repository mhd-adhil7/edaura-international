import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

const results = []

for (const [device, viewport] of [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
]) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const errors = []
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('pageerror', (error) => errors.push(error.message))

  await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
  await page.waitForTimeout(1400)
  const hero = await page.evaluate(() => {
    const title = document.querySelector('.hero__title')
    const skip = document.querySelector('.skip-link')
    return {
      titleOpacity: title ? getComputedStyle(title).opacity : null,
      titleText: title?.textContent?.replace(/\s+/g, ' ').trim(),
      skipTop: skip?.getBoundingClientRect().top,
      bodyOverflow: getComputedStyle(document.body).overflow,
    }
  })

  const gallery = page.locator('.gallery-section')
  await gallery.scrollIntoViewIfNeeded()
  await page.waitForTimeout(1200)
  const items = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.gallery-item')).map((el) => ({
      opacity: getComputedStyle(el).opacity,
      transform: getComputedStyle(el).transform,
      height: el.getBoundingClientRect().height,
    })),
  )
  await page.screenshot({ path: `.qa/viewport-gallery-${device}.png` })
  await page.locator('.gallery-section').screenshot({
    path: `.qa/gallery-section-${device}.png`,
  })

  const trigger = page.locator('.gallery-item__trigger').first()
  await trigger.click()
  await page.waitForTimeout(500)
  const open = await page.evaluate(() => ({
    dialog: !!document.querySelector('[role="dialog"]'),
    title: document.querySelector('.gallery-lightbox__title')?.textContent,
    count: document.querySelector('.gallery-lightbox__count')?.textContent?.trim(),
    bodyOverflow: document.body.style.overflow,
    activeLabel: document.activeElement?.getAttribute('aria-label'),
  }))
  await page.screenshot({ path: `.qa/lightbox-${device}.png` })

  await page.keyboard.press('ArrowRight')
  await page.waitForTimeout(400)
  const next = await page.evaluate(() => ({
    title: document.querySelector('.gallery-lightbox__title')?.textContent,
    count: document.querySelector('.gallery-lightbox__count')?.textContent?.trim(),
  }))

  await page.keyboard.press('Escape')
  await page.waitForTimeout(300)
  const closed = await page.evaluate(() => ({
    dialog: !!document.querySelector('[role="dialog"]'),
    bodyOverflow: document.body.style.overflow,
    activeLabel: document.activeElement?.getAttribute('aria-label'),
  }))

  results.push({ device, hero, items, open, next, closed, errors })
  await context.close()
}

await browser.close()
console.log(JSON.stringify(results, null, 2))
