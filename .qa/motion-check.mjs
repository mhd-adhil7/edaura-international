import { chromium } from 'playwright-core'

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

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
const page = await context.newPage()
const errors = []
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})
page.on('pageerror', (error) => errors.push(error.message))

for (const [name, route] of routes) {
  await page.goto(`http://127.0.0.1:5173${route}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('#main')
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.7)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 120))
    }
  })
  await page.waitForTimeout(1400)

  const hidden = await page.evaluate(() => {
    const selectors = 'h1, h2, h3, p, img, .line-inner, .reveal'
    return Array.from(document.querySelectorAll(selectors))
      .filter((el) => {
        if (el.closest('.mobile-menu, .nav-dropdown, [aria-hidden="true"]')) return false
        if (el.tagName === 'IMG' && !el.closest('main')) return false
        const style = getComputedStyle(el)
        const rect = el.getBoundingClientRect()
        return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && Number(style.opacity) < 0.9
      })
      .slice(0, 10)
      .map((el) => ({
        tag: el.tagName.toLowerCase(),
        cls: el.className?.toString?.().slice(0, 60) || '',
        opacity: getComputedStyle(el).opacity,
        text: el.textContent?.replace(/\s+/g, ' ').trim().slice(0, 50) || '',
      }))
  })

  const text = await page.evaluate(() => document.querySelector('h1')?.textContent?.replace(/\s+/g, ' ').trim())
  console.log(name, '| h1:', text, '| hidden:', hidden.length, hidden.length ? JSON.stringify(hidden) : '')
}

console.log('errors:', errors.length ? errors : 'none')
await browser.close()
