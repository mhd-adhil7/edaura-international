import { chromium } from 'playwright-core'

const BASE = process.env.QA_BASE || 'http://127.0.0.1:5173'
const routes = [
  ['home', '/'],
  ['about', '/about'],
  ['study-abroad', '/study-abroad'],
  ['academy', '/academy'],
  ['credit-transfer', '/credit-transfer'],
  ['edaura-plus', '/edaura-plus'],
  ['universities', '/universities'],
  ['stories', '/stories'],
  ['contact', '/contact'],
  ['not-found', '/missing-page'],
]
const widths = [360, 375, 390, 430, 768, 1024, 1280, 1440, 1920]

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

let failures = 0

for (const width of widths) {
  const context = await browser.newContext({
    viewport: { width, height: width < 768 ? 844 : 900 },
    deviceScaleFactor: 1,
  })
  const page = await context.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const results = []

  for (const [name, route] of routes) {
    await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
    await page.waitForSelector('#main')
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.8)
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((resolve) => setTimeout(resolve, 50))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(180)

    const metrics = await page.evaluate(() => {
      const doc = document.documentElement
      const body = document.body
      const overflowing = Array.from(document.querySelectorAll('body *'))
        .filter((el) => {
          const style = getComputedStyle(el)
          if (style.overflowX !== 'visible') return false
          return el.scrollWidth > el.clientWidth + 1 && el.clientWidth > 0
        })
        .slice(0, 6)
        .map((el) => ({
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString?.().slice(0, 70) || '',
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth,
        }))
      return {
        overflow: Math.max(doc.scrollWidth, body.scrollWidth) - window.innerWidth,
        overflowing,
      }
    })

    if (metrics.overflow > 1) {
      failures += 1
      results.push(`❌ ${name}: ${metrics.overflow}px ${JSON.stringify(metrics.overflowing)}`)
    }
  }

  if (!results.length) {
    console.log(`✅ ${width}px — all routes fit`)
  } else {
    console.log(`❌ ${width}px`)
    for (const line of results) console.log(`   ${line}`)
  }

  await context.close()
}

await browser.close()
console.log(failures === 0 ? '\nAll widths pass.' : `\n${failures} width/route combinations overflow.`)
