import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/about', { waitUntil: 'networkidle' })
const info = await page.evaluate(() => {
  const el = document.querySelector('.about-presence__country strong')
  const rules = []
  for (const sheet of document.styleSheets) {
    let list
    try {
      list = sheet.cssRules
    } catch {
      continue
    }
    const walk = (ruleList, media = '') => {
      for (const rule of ruleList) {
        if (rule.cssRules) {
          walk(rule.cssRules, rule.conditionText || media)
          continue
        }
        if (!rule.selectorText) continue
        try {
          if (el.matches(rule.selectorText)) {
            rules.push({ selector: rule.selectorText, media, css: rule.style.cssText })
          }
        } catch {}
      }
    }
    walk(list)
  }
  return { class: el.className, outer: el.outerHTML, rules }
})
console.log(JSON.stringify(info, null, 2))
await browser.close()
