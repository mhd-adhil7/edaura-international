import { chromium } from 'playwright-core'
import { mkdir } from 'node:fs/promises'

const BASE = 'http://127.0.0.1:5173'
const OUT = '.qa'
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

const viewports = [
  ['desktop', { width: 1440, height: 900 }],
  ['mobile', { width: 390, height: 844 }],
]

await mkdir(OUT, { recursive: true })

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

const report = []

for (const [device, viewport] of viewports) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 })
  const page = await context.newPage()
  const errors = []

  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`)
  })
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`))

  await page.emulateMedia({ reducedMotion: 'reduce' })

  const warmUp = async () => {
    await page.evaluate(async () => {
      const step = Math.round(window.innerHeight * 0.75)
      for (let y = 0; y < document.body.scrollHeight; y += step) {
        window.scrollTo(0, y)
        await new Promise((resolve) => setTimeout(resolve, 90))
      }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(450)
  }

  for (const [name, route] of routes) {
    errors.length = 0
    const response = await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
    await page.waitForSelector('#main', { timeout: 10000 }).catch(() => {})
    await warmUp()
    await page.waitForTimeout(250)

    const metrics = await page.evaluate(() => {
      const root = document.documentElement
      const body = document.body
      return {
        scrollWidth: Math.max(root.scrollWidth, body.scrollWidth),
        innerWidth: window.innerWidth,
        title: document.title,
        h1: document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim() || '',
        mainHeight: document.querySelector('#main')?.scrollHeight || 0,
        imgCount: document.images.length,
        brokenImages: Array.from(document.images)
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute('src')),
      }
    })

    await page.screenshot({ path: `${OUT}/${name}-${device}.png`, fullPage: true })

    report.push({
      device,
      name,
      status: response?.status() || 0,
      overflow: metrics.scrollWidth - metrics.innerWidth,
      title: metrics.title,
      h1: metrics.h1,
      height: metrics.mainHeight,
      images: metrics.imgCount,
      brokenImages: metrics.brokenImages,
      errors: [...errors],
    })
  }

  await context.close()
}

await browser.close()

for (const row of report) {
  const flags = []
  if (row.status !== 200) flags.push(`STATUS ${row.status}`)
  if (row.overflow > 1) flags.push(`OVERFLOW ${row.overflow}px`)
  if (row.brokenImages.length) flags.push(`BROKEN ${row.brokenImages.join(', ')}`)
  if (row.errors.length) flags.push(`ERRORS ${row.errors.join(' | ')}`)
  console.log(
    `${row.device.padEnd(8)} ${row.name.padEnd(16)} ${String(row.height).padStart(6)}px imgs=${String(row.images).padStart(2)} ${flags.length ? '❌ ' + flags.join(' ; ') : '✅'}`,
  )
  console.log(`         h1: ${row.h1}`)
  console.log(`         title: ${row.title}`)
}
