import { chromium } from 'playwright-core'

const BASE = process.env.QA_BASE || 'http://127.0.0.1:5174'
const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

for (const [name, route] of [
  ['about', '/about'],
  ['study', '/study-abroad'],
  ['academy', '/academy'],
  ['plus', '/edaura-plus'],
]) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const page = await context.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('#main')
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 20))
    }
  })
  const gold = await page.evaluate(() => {
    const out = []
    for (const el of document.querySelectorAll('body *')) {
      const cs = getComputedStyle(el)
      if (cs.color !== 'rgb(198, 154, 69)') continue
      const text = el.textContent?.replace(/\s+/g, ' ').trim()
      if (!text) continue
      const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())
      if (!own) continue
      out.push({
        tag: el.tagName.toLowerCase(),
        cls: el.className?.toString?.() || '',
        parent: el.parentElement?.className?.toString?.() || el.parentElement?.tagName,
        text: text.slice(0, 50),
        size: cs.fontSize,
        bg: getComputedStyle(el.closest('section, header, footer, .brand-card, .brand-mini') || el).backgroundColor,
      })
    }
    return out
  })
  console.log(`\n=== ${name} ===`)
  for (const item of gold) console.log(JSON.stringify(item))
  await context.close()
}

await browser.close()
