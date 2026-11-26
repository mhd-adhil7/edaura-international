import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

await mkdir('.qa/tablet', { recursive: true })

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

for (const width of [360, 768, 1024]) {
  const context = await browser.newContext({
    viewport: { width, height: width === 1024 ? 900 : 844 },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('http://127.0.0.1:5173', { waitUntil: 'networkidle' })
  await page.waitForSelector('#main')
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(350)

  const sections = await page.$$('#main > *')
  let index = 0
  for (const section of sections) {
    index += 1
    await section.scrollIntoViewIfNeeded()
    await page.waitForTimeout(100)
    await section.screenshot({
      path: `.qa/tablet/home-${width}-${String(index).padStart(2, '0')}.png`,
    })
  }
  console.log(width, sections.length)
  await context.close()
}

await browser.close()
