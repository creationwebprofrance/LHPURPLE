// Turns the Runway originals in raw/ into web assets.
//   raw/*.png      -> public/media/*.jpg   (photos)
//   raw/satin.png, pince.png, goupillon.png, palette.png -> public/media/*.webp (transparent cutouts)
//   raw/hero.mp4   -> public/media/hero.mp4 + hero.jpg (poster)
//   raw/geste.mp4  -> public/frames/d_000.webp (desktop) and m_000.webp (phones), for the scroll scrub
// The real logo and the portrait of Laurence come from the repository (../logo, ../images).
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, rmSync, copyFileSync } from 'node:fs'

mkdirSync('public/media', { recursive: true })
const run = (args) => execFileSync(ffmpeg, ['-y', '-loglevel', 'error', ...args], { stdio: 'inherit' })

// transparent cutouts: crop to the object (box measured on the alpha), keep the alpha
const CUTOUTS = {
  satin: { box: [100, 226, 2960, 1118], width: 2400 },
  pince: { box: [202, 250, 1846, 1896], width: 1000 },
  palette: { box: [104, 208, 1944, 1842], width: 1000 },
  goupillon: { box: [710, 206, 1336, 1842], width: 700 },
}
const PAD = 16
for (const [n, { box, width }] of Object.entries(CUTOUTS)) {
  if (!existsSync(`raw/${n}.png`)) continue
  const meta = await sharp(`raw/${n}.png`).metadata()
  const left = Math.max(0, box[0] - PAD), top = Math.max(0, box[1] - PAD)
  const w = Math.min(meta.width, box[2] + PAD) - left, h = Math.min(meta.height, box[3] + PAD) - top
  await sharp(`raw/${n}.png`)
    .extract({ left, top, width: w, height: h })
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 84, alphaQuality: 90 })
    .toFile(`public/media/${n}.webp`)
}

// photos
const wide = { hero_eye: 2200, studio: 2200, geste: 1800 }
for (const f of readdirSync('raw').filter((f) => f.endsWith('.png') && !(f.replace('.png', '') in CUTOUTS))) {
  const n = f.replace('.png', '')
  await sharp(`raw/${f}`)
    .resize({ width: wide[n] || 1400, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(`public/media/${n}.jpg`)
}

// real assets of the studio
copyFileSync('../logo/LH-PURPLE-logo-clair.png', 'public/media/logo.png')
copyFileSync('../logo/LH-PURPLE-logo-sombre.png', 'public/media/logo-dark.png')
await sharp('../images/ig-laurence.jpg').jpeg({ quality: 86 }).toFile('public/media/laurence.jpg')

// hero loop: silent, light, starts fast
if (existsSync('raw/hero.mp4')) {
  run(['-i', 'raw/hero.mp4', '-an', '-vf', 'scale=1600:-2', '-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', 'public/media/hero.mp4'])
  run(['-i', 'raw/hero.mp4', '-frames:v', '1', '-q:v', '3', 'public/media/hero_poster.jpg'])
}

// the gesture, as a strip of frames driven by the scroll
if (existsSync('raw/geste.mp4')) {
  rmSync('public/frames', { recursive: true, force: true })
  mkdirSync('public/frames', { recursive: true })
  const N = 96
  const tmp = 'raw/_frames'
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp)
  // read the real duration so the N frames span the whole clip
  let dur = 10
  try { execFileSync(ffmpeg, ['-i', 'raw/geste.mp4'], { stdio: 'pipe' }) } catch (e) {
    const m = String(e.stderr).match(/Duration: (\d+):(\d+):([\d.]+)/)
    if (m) dur = +m[1] * 3600 + +m[2] * 60 + +m[3]
  }
  run(['-i', 'raw/geste.mp4', '-vf', `fps=${N / dur},scale=1600:-2`, '-frames:v', String(N), `${tmp}/f_%03d.png`])
  const frames = readdirSync(tmp).sort()
  for (const [i, f] of frames.entries()) {
    const id = String(i).padStart(3, '0')
    await sharp(`${tmp}/${f}`).resize({ width: 1440 }).webp({ quality: 68 }).toFile(`public/frames/d_${id}.webp`)
    await sharp(`${tmp}/${f}`).resize({ width: 760 }).webp({ quality: 64 }).toFile(`public/frames/m_${id}.webp`)
  }
  rmSync(tmp, { recursive: true, force: true })
  console.log(`${frames.length} frames`)
}
console.log(readdirSync('public/media').join(' '))
