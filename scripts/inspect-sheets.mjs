import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.goto('http://127.0.0.1:5173/about', { waitUntil: 'networkidle' })
const info = await page.evaluate(() => {
  const el = document.querySelector('.about-presence__country strong')
  const section = el.closest('section')
  return {
    sheets: [...document.styleSheets].map((sheet) => ({
      href: sheet.href,
      rules: (() => {
        try {
          return sheet.cssRules.length
        } catch {
          return 'blocked'
        }
      })(),
    })),
    links: [...document.querySelectorAll('link[rel=stylesheet]')].map((l) => l.href),
    styleTags: [...document.querySelectorAll('style')].map((s) => s.textContent.slice(0, 200)),
    strongInline: el.getAttribute('style'),
    sectionClass: section.className,
    sectionInline: section.getAttribute('style'),
    strongColor: getComputedStyle(el).color,
    sectionColor: getComputedStyle(section).color,
  }
})
console.log(JSON.stringify(info, null, 2))
await browser.close()
