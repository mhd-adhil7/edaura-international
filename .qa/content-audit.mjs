import { chromium } from 'playwright-core'
import fs from 'node:fs'

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
})

const base = 'http://127.0.0.1:5173'
const pages = [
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

const banned = [
  /\b(USA|United States|Canada|Australia|Germany|Ireland|New Zealand|Europe|Dubai|Abu Dhabi|Singapore|Malaysia)\b/i,
  /\b(scholarship|scholarships|visa|visas|ranking|rankings|accreditation|accreditations|guarantee|guarantees|IELTS|TOEFL|GMAT|GRE|eligibility|intake|tuition|living costs)\b/i,
  /\b(shortlisting|shortlist|counselling|counseling|pre-departure|profile review|deadline tracking|application documentation)\b/i,
  /\b(partner university|official logo pending|logo slots|student story one|student story two|student story three|student story four)\b/i,
  /\b(to be confirmed|pending approval|privacy — pending|terms — pending|instagram|linkedin|facebook)\b/i,
]

const oldClaims = [
  'One Group. A World of Opportunities.',
  'Built around the student',
  'Principles over promises',
  'Two countries. One standard',
  'Learning That Moves With You',
  'Six ways to keep moving',
  'Flexibility with clear boundaries',
  'A pathway for every stage',
  'Clear terms. Before you commit',
  'Prior learning. New direction',
  'Three routes to progress',
  'Prepare the full picture',
  'From transcript to outcome',
  'Set realistic expectations',
  'Everything You Need. Beyond the Classroom',
  'Support without the guesswork',
  'Providers decide. We help you prepare',
  'Strong Academic Connections. Greater Opportunities',
  'Relationships that open doors',
  'Connections with clear context',
  'Open to new academic conversations',
  'The Right Fit Starts With Clarity',
  'Your Next Chapter Starts Here',
  "Let's Talk About What's Next",
  'Find the Pathway That Fits',
  'Already Started? Keep Going',
  'Plan the Details. Protect the Plan',
  'Not Ready to Write? Look Around',
  'In Their Own Words',
  'Real journeys. Published with consent',
  'Global education. Grounded support.',
  'Your Future Has No Borders',
]

fs.mkdirSync('.qa/audit/text', { recursive: true })

for (const [name, path] of pages) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 1000 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',
  })
  const page = await context.newPage()
  await page.goto(base + path, { waitUntil: 'networkidle' })
  await page.evaluate(async () => {
    const step = Math.max(300, window.innerHeight * 0.7)
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await new Promise((resolve) => setTimeout(resolve, 60))
    }
    window.scrollTo(0, 0)
  })
  await page.waitForTimeout(500)
  const text = await page.locator('body').innerText()
  fs.writeFileSync(`.qa/audit/text/${name}.txt`, text)

  const lines = text.split('\n').map((line) => line.trim()).filter(Boolean)
  const hits = []
  for (const line of lines) {
    if (line.includes('No fictional testimonials')) continue
    if (line.includes('Current university names and approved logos')) continue
    if (banned.some((pattern) => pattern.test(line))) hits.push(`BANNED: ${line}`)
    if (oldClaims.some((claim) => line.includes(claim))) hits.push(`OLD CLAIM: ${line}`)
  }

  console.log(`\n=== ${name} (${path}) ===`)
  if (hits.length) {
    hits.forEach((hit) => console.log(hit))
  } else {
    console.log('No banned or legacy claims found.')
  }
  await context.close()
}

await browser.close()
