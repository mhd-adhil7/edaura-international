import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
for (const route of ['/study-abroad', '/about']) {
  await page.goto(`http://127.0.0.1:5173${route}`, { waitUntil: 'networkidle' })
  const info = await page.evaluate(() => {
    const strip = document.querySelector('.stat-strip, .about-presence__stats')
    if (!strip) return null
    const strong = strip.querySelector('strong')
    const p = strip.querySelector('p')
    return {
      stripClass: strip.className,
      stripColor: getComputedStyle(strip).color,
      strongClass: strong?.className,
      strongColor: getComputedStyle(strong).color,
      pColor: getComputedStyle(p).color,
      matched: [...document.styleSheets].flatMap((sheet) => {
        try {
          return [...sheet.cssRules]
        } catch {
          return []
        }
      }).filter((rule) => rule.selectorText?.includes('stat-strip--light')).map((rule) => rule.cssText),
    }
  })
  console.log(route, JSON.stringify(info, null, 2))
}
await browser.close()
