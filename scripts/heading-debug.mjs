import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })

const info = await page.evaluate(async () => {
  const el = document.querySelector('.study-band h2')
  const homeSheet = Array.from(document.styleSheets).find((s) =>
    (s.ownerNode?.getAttribute?.('data-vite-dev-id') || '').includes('home.css'),
  )
  const text = homeSheet?.ownerNode?.textContent || ''
  const idx = text.indexOf('study-band h2')
  const snippet = idx >= 0 ? text.slice(Math.max(0, idx - 80), idx + 160) : 'NOT FOUND'

  const style = document.createElement('style')
  style.textContent = '.study-band h2 { color: rgb(255, 0, 0); }'
  document.head.appendChild(style)
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))
  const afterFrames = getComputedStyle(el).color
  await new Promise((r) => setTimeout(r, 600))
  const afterWait = getComputedStyle(el).color

  return {
    inline: el.getAttribute('style'),
    transition: getComputedStyle(el).transition,
    sheetTextLength: text.length,
    snippet,
    afterFrames,
    afterWait,
  }
})

console.log(JSON.stringify(info, null, 2))
await browser.close()
