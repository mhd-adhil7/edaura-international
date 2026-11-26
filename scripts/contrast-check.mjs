import { chromium } from 'playwright-core'

const BASE = process.env.QA_BASE || 'http://127.0.0.1:5174'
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

for (const [name, route] of routes) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const page = await context.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('#main')
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.8)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 30))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(250)

  const flags = await page.evaluate(() => {
    const parse = (value) => {
      const match = value.match(/rgba?\(([^)]+)\)/)
      if (!match) return null
      const parts = match[1].split(',').map((part) => Number.parseFloat(part.trim()))
      return { r: parts[0], g: parts[1], b: parts[2], a: parts.length > 3 ? parts[3] : 1 }
    }
    const over = (fg, bg) => ({
      r: fg.r * fg.a + bg.r * (1 - fg.a),
      g: fg.g * fg.a + bg.g * (1 - fg.a),
      b: fg.b * fg.a + bg.b * (1 - fg.a),
      a: 1,
    })
    const lum = ({ r, g, b }) => {
      const channel = (value) => {
        const v = value / 255
        return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
      }
      return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b)
    }
    const ratio = (a, b) => {
      const l1 = lum(a)
      const l2 = lum(b)
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
    }
    const backgroundFor = (el) => {
      const stack = []
      let node = el
      let hasImage = false
      while (node && node !== document.documentElement) {
        const cs = getComputedStyle(node)
        if (cs.backgroundImage && cs.backgroundImage !== 'none') {
          const gradientOnly = cs.backgroundImage.includes('linear-gradient') && !cs.backgroundImage.includes('url(')
          if (!gradientOnly) hasImage = true
        }
        const color = parse(cs.backgroundColor)
        if (color && color.a > 0) stack.unshift(color)
        node = node.parentElement
      }
      let bg = { r: 255, g: 255, b: 255, a: 1 }
      for (const color of stack) bg = over(color, bg)
      return { bg, hasImage }
    }

    const selectors = 'h1,h2,h3,h4,p,li,a,button,span,strong,dt,dd,label,blockquote'
    const results = []
    for (const el of document.querySelectorAll(selectors)) {
      const text = el.textContent?.replace(/\s+/g, ' ').trim()
      if (!text || text.length < 3) continue
      if (el.closest('.sr-only, [aria-hidden="true"]')) continue
      const cs = getComputedStyle(el)
      if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) < 0.15) continue
      const rect = el.getBoundingClientRect()
      if (rect.width < 2 || rect.height < 2) continue
      if (rect.bottom < 0 || rect.top > document.body.scrollHeight) continue
      const color = parse(cs.color)
      if (!color) continue
      const { bg, hasImage } = backgroundFor(el)
      if (hasImage) continue
      const fg = over(color, bg)
      const contrast = ratio(fg, bg)
      const size = Number.parseFloat(cs.fontSize)
      const weight = Number.parseInt(cs.fontWeight, 10) || 400
      const large = size >= 24 || (size >= 18.66 && weight >= 600)
      const threshold = large ? 2.2 : 3
      if (contrast < threshold) {
        results.push({
          text: text.slice(0, 70),
          tag: el.tagName.toLowerCase(),
          cls: el.className?.toString?.().slice(0, 60) || '',
          color: cs.color,
          bg: `rgb(${Math.round(bg.r)}, ${Math.round(bg.g)}, ${Math.round(bg.b)})`,
          contrast: Number(contrast.toFixed(2)),
          size: Number(size.toFixed(1)),
        })
      }
    }
    return results.slice(0, 20)
  })

  if (flags.length) {
    console.log(`\n${name} (${route})`)
    for (const flag of flags) {
      console.log(
        `  ${flag.contrast}:1  <${flag.tag} class="${flag.cls}"> "${flag.text}"  color=${flag.color} bg=${flag.bg} size=${flag.size}`,
      )
    }
  } else {
    console.log(`${name}: no low-contrast text found`)
  }

  await context.close()
}

await browser.close()
