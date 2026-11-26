import { chromium } from 'playwright-core'

const browser = await chromium.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
})

for (const [name, width, height] of [
  ['not-found-desktop', 1440, 900],
  ['not-found-mobile', 390, 844],
  ['not-found-360', 360, 844],
  ['home-testimonial-390', 390, 844],
  ['home-testimonial-768', 768, 900],
  ['contact-hero-360', 360, 844],
]) {
  const context = await browser.newContext({ viewport: { width, height } })
  const page = await context.newPage()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  const route = name.startsWith('not-found') ? '/missing-page' : name.startsWith('contact') ? '/contact' : '/'
  await page.goto(`http://127.0.0.1:5173${route}`, { waitUntil: 'networkidle' })
  await page.waitForSelector('#main')
  if (name.startsWith('home-testimonial')) {
    await page.locator('.testimonials').scrollIntoViewIfNeeded()
    await page.waitForTimeout(400)
  }
  await page.screenshot({ path: `.qa/${name}.png` })
  await context.close()
}

await browser.close()
