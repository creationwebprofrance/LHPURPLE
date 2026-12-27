// Builds the salon visit (public/visit) from raw/salon.
//   entree.mp4    doors open, the camera walks in      -> d_a000.webp … and m_a000.webp …
//   approche.mp4  from the wide view to the bed        -> d_b000.webp … and m_b000.webp …
//   table.png + lit.png   -> pano_bed.webp   (one wall, the camera pans from the bed to the table)
//   table.png + neon.png  -> pano_neon.webp  (same wall, the camera pans from the table to the neon)
// Phones get a 3:4 crop that follows the subject, so the picture stays sharp and light.
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'
import { execFileSync } from 'node:child_process'
import { mkdirSync, readdirSync, rmSync } from 'node:fs'

const OUT = 'public/visit'
rmSync(OUT, { recursive: true, force: true })
mkdirSync(OUT, { recursive: true })
const smooth = (k) => { k = Math.min(1, Math.max(0, k)); return k * k * (3 - 2 * k) }

// focal x of the phone crop at the start and at the end of each clip (kept in step with FOCAL in main.js)
const CLIPS = [
  { id: 'a', src: 'entree', from: 0.3, n: 112, focal: [0.5, 0.548] },
  { id: 'b', src: 'approche', from: 0.1, n: 116, focal: [0.548, 0.62] },
]
for (const { id, src, from, n, focal } of CLIPS) {
  const tmp = `raw/_${id}`
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp)
  // the clips are 24 fps: every real frame is kept, none is invented
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-ss', String(from), '-i', `raw/salon/${src}.mp4`, '-vf', 'fps=24', '-frames:v', String(n), `${tmp}/f_%03d.png`])
  const files = readdirSync(tmp).sort()
  const job = async (f, i) => {
    const num = String(i).padStart(3, '0')
    await sharp(`${tmp}/${f}`).resize({ width: 1600 }).webp({ quality: 74, effort: 5 }).toFile(`${OUT}/d_${id}${num}.webp`)
    const c = focal[0] + (focal[1] - focal[0]) * smooth(i / (files.length - 1))
    await sharp(`${tmp}/${f}`).extract({ left: Math.round(1920 * c - 405), top: 0, width: 810, height: 1080 }).resize({ width: 690 }).webp({ quality: 62, effort: 5 }).toFile(`${OUT}/m_${id}${num}.webp`)
  }
  for (let i = 0; i < files.length; i += 8) await Promise.all(files.slice(i, i + 8).map((f, k) => job(f, i + k)))
  rmSync(tmp, { recursive: true, force: true })
  if (files.length !== n) throw new Error(`${id}: ${files.length} frames, ${n} expected (keep CLIP in visit.js in step)`)
  console.log(id, files.length)
}

// panoramas : two pictures of the same black wall, blended where both are dark
const W = 1920, H = 1080, OV = 0.4
const load = (n) => sharp(`raw/salon/${n}.png`).resize(W, H, { fit: 'fill' }).removeAlpha().raw().toBuffer()
const [table, lit, neonSrc] = await Promise.all(['table', 'lit', 'neon'].map(load))
// the neon picture is lifted so that its ceiling meets the ceiling of the table picture
const LIFT = 150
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
  await img().webp({ quality: 80 }).toFile(`${OUT}/d_${name}.webp`)
  await img().resize({ height: 920 }).webp({ quality: 70 }).toFile(`${OUT}/m_${name}.webp`)
}
await pano(table, lit, 'bed')
await pano(table, neon, 'neon')
