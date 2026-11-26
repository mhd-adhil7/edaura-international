import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/about', { waitUntil: 'networkidle' })
const info = await page.evaluate(() => {
  const section = document.querySelector('#about-presence-title').closest('section')
  const pick = (sel) => {
    const el = section.querySelector(sel)
    if (!el) return null
    const cs = getComputedStyle(el)
    return { sel, color: cs.color, background: cs.backgroundColor, borderColor: cs.borderColor }
  }
  return {
    section: getComputedStyle(section).backgroundColor,
    eyebrow: pick('.eyebrow'),
    h2: pick('h2'),
    body: pick('.body-copy'),
    link: pick('.link-arrow'),
    country: pick('.about-presence__country strong'),
    stat: pick('.about-presence__stats strong'),
    statP: pick('.about-presence__stats p'),
  }
})
console.log(JSON.stringify(info, null, 2))
await browser.close()
