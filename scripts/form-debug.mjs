import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto('http://127.0.0.1:5173/contact', { waitUntil: 'networkidle' })

const rows = await page.evaluate(() => {
  const form = document.querySelector('.form-grid')
  const formRect = form.getBoundingClientRect()
  return {
    form: {
      left: formRect.left,
      right: formRect.right,
      width: formRect.width,
      scrollWidth: form.scrollWidth,
      clientWidth: form.clientWidth,
      padding: getComputedStyle(form).padding,
      gap: getComputedStyle(form).gap,
      columns: getComputedStyle(form).gridTemplateColumns,
    },
    wide: Array.from(form.querySelectorAll('*'))
      .map((el) => {
        const r = el.getBoundingClientRect()
        return {
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString?.().slice(0, 50) || '',
          text: (el.childElementCount ? '' : el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40),
          left: Math.round(r.left),
          right: Math.round(r.right),
          width: Math.round(r.width),
          scrollWidth: el.scrollWidth,
          clientWidth: el.clientWidth,
        }
      })
      .filter((row) => row.right > 360 || row.scrollWidth > row.clientWidth + 1),
  }
})
console.log(JSON.stringify(rows, null, 2))
await browser.close()
