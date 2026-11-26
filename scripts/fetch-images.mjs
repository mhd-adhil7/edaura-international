/**
 * Asset pipeline: downloads the licensed source photography and produces
 * optimized WebP crops used across the site.
 *
 * Sources: Unsplash (Unsplash License) and Pexels (Pexels License).
 * Run with: node scripts/fetch-images.mjs
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const OUT = path.resolve('public/images')

const unsplash = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=88`
const pexels = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=2400`

/** key, folder, remote, crop width, crop height, focal position */
const assets = [
  // Hero / editorial
  ['hero-students', 'hero', pexels(6146970), 1400, 1750, 'attention'],
  ['hero-portrait', 'hero', pexels(5905859), 900, 1150, 'attention'],
  ['hero-airport', 'hero', unsplash('1530521954074-e64f6810b32d'), 1000, 1200, 'attention'],
  ['hero-campus', 'hero', unsplash('1562774053-701939374585'), 1600, 1000, 'attention'],

  // Students
  ['students-group', 'students', unsplash('1517486808906-6ca8b3f04846'), 1800, 1200, 'attention'],
  ['students-lawn', 'students', pexels(6146970), 1800, 1200, 'attention'],
  ['students-collaboration', 'students', pexels(1595391), 1800, 1200, 'attention'],
  ['students-city', 'students', unsplash('1529156069898-49953e39b3ac'), 1800, 1150, 'attention'],
  ['students-graduation', 'students', pexels(1205651), 1800, 1150, 'attention'],
  ['students-talking', 'students', unsplash('1543269865-cbf427effbad'), 1800, 1200, 'attention'],
  ['students-walking', 'students', unsplash('1591123120675-6f7f1aae0e5b'), 1800, 1200, 'attention'],
  ['student-portrait', 'students', pexels(5905859), 900, 1125, 'attention'],
  ['student-online', 'students', pexels(5905709), 1500, 1100, 'attention'],
  ['student-laptop', 'students', pexels(3769021), 1500, 1100, 'attention'],
  ['students-classroom', 'students', unsplash('1524178232363-1fb2b075b655'), 1800, 1150, 'attention'],

  // Campus
  ['campus-main', 'campus', unsplash('1562774053-701939374585'), 1800, 1100, 'attention'],
  ['campus-library', 'campus', unsplash('1498243691581-b145c3f54a5a'), 1600, 1100, 'attention'],
  ['campus-building', 'campus', unsplash('1592280771190-3e2e4d571952'), 1600, 1100, 'attention'],
  ['campus-quad', 'campus', unsplash('1591123120675-6f7f1aae0e5b'), 1600, 1100, 'attention'],
  ['campus-hall', 'campus', unsplash('1606761568499-6d2451b23c66'), 1600, 1100, 'attention'],

  // Academy
  ['academy-online', 'academy', pexels(4145190), 1700, 1100, 'attention'],
  ['academy-professional', 'academy', unsplash('1454165804606-c3d57bc86b40'), 1700, 1100, 'attention'],
  ['academy-mentor', 'academy', unsplash('1551836022-d5d88e9218df'), 1700, 1100, 'attention'],
  ['academy-study', 'academy', unsplash('1513258496099-48168024aec0'), 1000, 1300, 'attention'],

  // Travel
  ['travel-airport', 'travel', unsplash('1530521954074-e64f6810b32d'), 1700, 1100, 'attention'],
  ['travel-plane', 'travel', unsplash('1488085061387-422e29b40080'), 1700, 1100, 'attention'],
  ['travel-backpacker', 'travel', unsplash('1503220317375-aaad61436b1b'), 1700, 1100, 'attention'],
  ['travel-departure', 'travel', pexels(2026324), 1700, 1100, 'attention'],

  // Assistance
  ['assistance-finance', 'assistance', unsplash('1554224155-6726b3ff858f'), 1700, 1100, 'attention'],
  ['assistance-currency', 'assistance', unsplash('1580519542036-c47de6196ba5'), 1700, 1100, 'attention'],
  ['assistance-handshake', 'assistance', unsplash('1521791136064-7986c2920216'), 1700, 1100, 'attention'],
  ['assistance-insurance', 'assistance', pexels(4386366), 1700, 1100, 'attention'],
  ['assistance-meeting', 'assistance', unsplash('1521737604893-d14cc237f11d'), 1700, 1100, 'attention'],

  // About
  ['about-consultation', 'about', unsplash('1551836022-d5d88e9218df'), 1700, 1200, 'attention'],
  ['about-team', 'about', pexels(3184292), 1700, 1100, 'attention'],
  ['about-library', 'about', unsplash('1568667256549-094345857637'), 1600, 1200, 'attention'],
  ['about-office', 'about', unsplash('1521737604893-d14cc237f11d'), 1600, 1100, 'attention'],

  // Testimonials (representative photography, not attributed to named students)
  ['student-01', 'testimonials', pexels(5905859), 900, 1100, 'attention'],
  ['student-02', 'testimonials', unsplash('1573497019940-1c28c88b4f3e'), 900, 1100, 'attention'],
  ['student-03', 'testimonials', unsplash('1573496359142-b8d87734a5a2'), 900, 1100, 'attention'],
  ['student-04', 'testimonials', pexels(2379004), 900, 1100, 'attention'],
]

async function download(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0 Safari/537.36',
      Accept: 'image/avif,image/webp,image/jpeg,*/*',
    },
  })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`)
  return Buffer.from(await res.arrayBuffer())
}

for (const [key, folder, remote, width, height, position] of assets) {
  try {
    const buffer = await download(remote)
    const dir = path.join(OUT, folder)
    await fs.mkdir(dir, { recursive: true })
    const target = path.join(dir, `${key}.webp`)
    await sharp(buffer)
      .resize(width, height, { fit: 'cover', position })
      .webp({ quality: 82, effort: 5 })
      .toFile(target)
    const { size } = await fs.stat(target)
    console.log(`✓ ${folder}/${key}.webp  ${width}×${height}  ${(size / 1024).toFixed(0)} KB`)
  } catch (error) {
    console.error(`✗ ${key}: ${error.message}`)
  }
}

// Social sharing image (1200×630) from the hero photograph.
try {
  const buffer = await download(pexels(6146970))
  await sharp(buffer)
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 86 })
    .toFile(path.join(OUT, 'hero', 'og-edaura.jpg'))
  console.log('✓ hero/og-edaura.jpg')
} catch (error) {
  console.error(`✗ og image: ${error.message}`)
}
