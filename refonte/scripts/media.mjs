// Turns the Runway originals in raw/ into web assets.
//   raw/*.png      -> public/media/*.jpg   (photos)
//   raw/satin.png, pince.png, goupillon.png, palette.png -> public/media/*.webp (transparent cutouts)
//   raw/hero.mp4   -> public/media/hero.mp4 + hero.jpg (poster)
// The real logo and the portrait of Laurence come from the repository (../logo, ../images).
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs'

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

console.log(readdirSync('public/media').join(' '))
