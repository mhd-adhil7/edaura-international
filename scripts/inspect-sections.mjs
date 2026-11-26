import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
for (const [route, selector] of [
  ['/study-abroad', '#study-support-title'],
  ['/academy', '#academy-notes-title'],
  ['/credit-transfer', '#credit-note-title'],
  ['/about', '#about-presence-title'],
]) {
  await page.goto(`http://127.0.0.1:5173${route}`, { waitUntil: 'networkidle' })
  const info = await page.evaluate((sel) => {
    const heading = document.querySelector(sel)
    const section = heading?.closest('section')
    const cs = section ? getComputedStyle(section) : null
    return {
      heading: heading?.textContent?.replace(/\s+/g, ' ').trim(),
      sectionClass: section?.className,
      background: cs?.backgroundColor,
      backgroundImage: cs?.backgroundImage,
      color: cs?.color,
      h2Color: heading ? getComputedStyle(heading).color : null,
      bodyColor: section ? getComputedStyle(section.querySelector('.body-copy')).color : null,
    }
  }, selector)
  console.log(route, info)
}
await browser.close()
