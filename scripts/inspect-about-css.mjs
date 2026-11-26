import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/about', { waitUntil: 'networkidle' })
const info = await page.evaluate(() => {
  const texts = [...document.querySelectorAll('style')].map((s) => s.textContent)
  const all = texts.join('\n')
  const indexes = []
  let i = -1
  while ((i = all.indexOf('.about-presence__country strong', i + 1)) !== -1) indexes.push(i)
  return {
    indexes,
    snippets: indexes.map((idx) => all.slice(Math.max(0, idx - 250), idx + 500)),
  }
})
console.log(JSON.stringify(info, null, 2))
await browser.close()
