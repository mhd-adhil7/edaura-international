import fs from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const files = []
async function walk(d) {
  for (const e of await fs.readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) await walk(p)
    else if (e.name.endsWith('.webp')) files.push(p)
  }
}
await walk('public/images')
files.sort()

const cols = 6
const cw = 250
const ch = 215
const rows = Math.ceil(files.length / cols)
const composites = []
for (let i = 0; i < files.length; i++) {
  const x = (i % cols) * cw
  const y = Math.floor(i / cols) * ch
  const img = await sharp(files[i]).resize(cw - 16, 170, { fit: 'cover' }).toBuffer()
  composites.push({ input: img, left: x + 8, top: y + 8 })
  const label = path.basename(files[i], '.webp')
  const svg = Buffer.from(
    `<svg width="${cw - 16}" height="26"><text x="0" y="18" font-family="Arial" font-size="13" font-weight="bold" fill="#111">${label}</text></svg>`,
  )
  composites.push({ input: svg, left: x + 8, top: y + 180 })
}
await sharp({ create: { width: cols * cw, height: rows * ch, channels: 3, background: '#ffffff' } })
  .composite(composites)
  .jpeg({ quality: 80 })
  .toFile(process.env.TEMP + '/edaura-final-contact.jpg')
console.log('ok', files.length)
