// Builds the salon visit (public/visit) from raw/salon.
//   entree.mp4    doors open, the camera walks in      -> d_a000.webp … and m_a000.webp …
//   approche.mp4  from the wide view to the bed        -> d_b000.webp … and m_b000.webp …
//   table.png + lit.png   -> pano_bed.webp   (one wall, the camera pans from the bed to the table)
//   table.png + neon.png  -> pano_neon.webp  (same wall, the camera pans from the table to the neon)
//   porte / salon.png      -> still_door, still_salon : the 2.7K originals, shown whenever the camera rests
// The frames keep the full size of the clips (1080p) ; only the stops go above it.
// Phones get a 3:4 crop that follows the subject, so the picture stays sharp and light.
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, rmSync } from 'node:fs'

const OUT = 'public/visit'
// everything by default ; `npm run visit a`, `b` or `stills` rebuilds one part (a before stills)
const ONLY = process.argv[2]
if (!ONLY) rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
const smooth = (k) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k) }

// focal x of the phone crop at the start and at the end of each clip (kept in step with FOCAL in main.js)
const CLIPS = [
  { id: 'a', src: 'entree', from: 0.3, n: 112, focal: [0.5, 0.548] },
  { id: 'b', src: 'approche', from: 0.1, n: 116, focal: [0.548, 0.62] },
]
// the frame on which the doors stop opening (DOORS_OPEN in visit.js)
const DOOR_FRAME = Math.round(0.36 * 111)
for (const { id, src, from, n, focal } of CLIPS.filter((c) => !ONLY || c.id === ONLY)) {
  const tmp = `raw/_${id}`
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp)
  // the clips are 24 fps: every real frame is kept, none is invented
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(from), '-i', `raw/salon/${src}.mp4`, '-vf', 'fps=24', '-frames:v', String(n), `${tmp}/f_%03d.png`])
  const files = readdirSync(tmp).sort()
  const job = async (f, i) => {
    const num = String(i).padStart(3, '0')
    // the first third is the door, almost still : its wall shows any compression
    const q = id === 'a' && i < 48 ? 82 : 76
    if (id === 'a' && i === DOOR_FRAME) await sharp(`${tmp}/${f}`).toFile('raw/_door.png')
    await sharp(`${tmp}/${f}`).sharpen({ sigma: 0.7, m1: 0.4, m2: 1.2 }).webp({ quality: q, effort: 5, smartSubsample: true }).toFile(`${OUT}/d_${id}${num}.webp`)
    const c = focal[0] + (focal[1] - focal[0]) * smooth(i / (files.length - 1))
    await sharp(`${tmp}/${f}`).extract({ left: Math.round(1920 * c - 405), top: 0, width: 810, height: 1080 }).sharpen({ sigma: 0.7, m1: 0.4, m2: 1.2 }).webp({ quality: q - 12, effort: 5, smartSubsample: true }).toFile(`${OUT}/m_${id}${num}.webp`)
  }
  for (let i = 0; i < files.length; i += 8) await Promise.all(files.slice(i, i + 8).map((f, k) => job(f, i + k)))
  rmSync(tmp, { recursive: true, force: true })
  if (files.length !== n) throw new Error(`${id}: ${files.length} frames, ${n} expected (keep CLIP in visit.js in step)`)
  console.log(id, files.length)
}

if (ONLY && ONLY !== 'stills') process.exit()

// panoramas : two pictures of the same black wall, blended where both are dark
const W = 2720, H = 1530, OV = 0.4
const load = (n) => sharp(`raw/salon/${n}.png`).resize(W, H, { fit: 'fill' }).removeAlpha().raw().toBuffer()
const [table, lit, neonSrc] = await Promise.all(['table', 'lit', 'neon'].map(load))
// the neon picture is lifted so that its ceiling meets the ceiling of the table picture
const LIFT = Math.round(H * 150 / 1080)
const neon = Buffer.alloc(neonSrc.length)
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const sy = Math.min(H - 1, y + LIFT), over = Math.max(0, y + LIFT - (H - 1)) / LIFT
  for (let c = 0; c < 3; c++) neon[(y * W + x) * 3 + c] = neonSrc[(sy * W + x) * 3 + c] * (1 - over * 0.35)
}
async function pano(a, b, name) {
  const o = Math.round(W * OV), T = 2 * W - o, d = Buffer.alloc(T * H * 3)
  for (let y = 0; y < H; y++) for (let x = 0; x < T; x++) {
    const bx = x - (W - o), k = smooth(bx / o)
    for (let c = 0; c < 3; c++) d[(y * T + x) * 3 + c] = (x < W ? a[(y * W + x) * 3 + c] : 0) * (1 - k) + (bx >= 0 ? b[(y * W + bx) * 3 + c] : 0) * k
  }
  const img = () => sharp(d, { raw: { width: T, height: H, channels: 3 } })
  await img().webp({ quality: 84, effort: 5, smartSubsample: true }).toFile(`${OUT}/d_${name}.webp`)
  await img().resize({ height: 1360 }).webp({ quality: 76, effort: 5, smartSubsample: true }).toFile(`${OUT}/m_${name}.webp`)
}
await pano(table, lit, 'bed')
await pano(table, neon, 'neon')

// stills : what the visitor looks at when nothing moves
async function still(input, name, focal) {
  await sharp(input).webp({ quality: 86, effort: 5, smartSubsample: true }).toFile(`${OUT}/d_still_${name}.webp`)
  const w = Math.round(H * 0.75)
  await sharp(input).extract({ left: Math.round(W * focal - w / 2), top: 0, width: w, height: H }).webp({ quality: 80, effort: 5, smartSubsample: true }).toFile(`${OUT}/m_still_${name}.webp`)
}
await still('raw/salon/salon.png', 'salon', 0.548)
// the doors were only filmed open : the facade comes from the original picture, the opening from the film,
// and the seam follows what actually changed between the two
{
  const rgb = (i) => i.resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).removeAlpha()
  const film = await rgb(sharp('raw/_door.png')).sharpen({ sigma: 1.3, m1: 0.6, m2: 2 }).raw().toBuffer()
  const front = await load('porte')
  const small = (buf) => sharp(buf, { raw: { width: W, height: H, channels: 3 } }).resize(340, 191, { fit: 'fill' }).greyscale().raw().toBuffer()
  const [fs, ps] = await Promise.all([small(film), small(front)])
  const gap = Buffer.alloc(fs.length)
  for (let i = 0; i < gap.length; i++) {
    const x = (i % 340) / 340, y = Math.floor(i / 340) / 191
    // the whole opening and its reflection are film (the closed doors must never show through), the sign is original
    const opening = x > 0.366 && x < 0.634 && y > 0.35
    gap[i] = opening || (y > 0.3 && Math.abs(fs[i] - ps[i]) > 14) ? 255 : 0
  }
  // two steps on purpose : sharp applies blur after resize whatever the order of the calls
  const wide = await sharp(gap, { raw: { width: 340, height: 191, channels: 1 } }).blur(4).linear(3, -20).blur(3).toColourspace('b-w').raw().toBuffer()
  const mask = await sharp(wide, { raw: { width: 340, height: 191, channels: 1 } }).resize(W, H, { fit: 'fill', kernel: 'cubic' }).toColourspace('b-w').raw().toBuffer()
  const out = Buffer.alloc(film.length)
  for (let i = 0; i < W * H; i++) { const k = mask[i] / 255; for (let c = 0; c < 3; c++) out[i * 3 + c] = film[i * 3 + c] * k + front[i * 3 + c] * (1 - k) }
  await still(await sharp(out, { raw: { width: W, height: H, channels: 3 } }).png().toBuffer(), 'door', 0.5 + 0.048 * smooth(0.36))
}
