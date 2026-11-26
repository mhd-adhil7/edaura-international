import { chromium } from 'playwright-core'

const routes = ['/', '/about', '/study-abroad', '/academy', '/credit-transfer', '/edaura-plus', '/universities', '/stories', '/contact']
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const context = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await context.newPage()

for (const route of routes) {
  await page.goto(`http://127.0.0.1:5173${route}`, { waitUntil: 'networkidle' })
  const hits = await page.evaluate(() => {
    const pattern = /^(0\d)(\s*[—–-]\s*|\s*$)|^(0\d)\s/
    return Array.from(document.querySelectorAll('#main *'))
      .filter((el) => el.children.length === 0)
      .map((el) => el.textContent.replace(/\s+/g, ' ').trim())
      .filter((text) => pattern.test(text))
      .slice(0, 20)
  })
  console.log(route, hits.length ? hits : 'clean')
}
await browser.close()
