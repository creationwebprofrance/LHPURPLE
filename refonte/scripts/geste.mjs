// The gesture, as a strip of frames driven by the scroll :
//   raw/geste.mp4 -> public/frames/d_000.webp (desktop) and m_000.webp (phones)
// Phones get a 3:4 crop : a tall screen only shows the middle of
// the picture, so a reduced wide frame would be stretched four times over.
import sharp from 'sharp'
import ffmpeg from 'ffmpeg-static'
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readdirSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const N = 96, DUR = 10.04 // N is also in main.js
mkdirSync('public/frames', { recursive: true })
const tmp = mkdtempSync(join(tmpdir(), 'lhp-geste-'))
execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', 'raw/geste.mp4', '-vf', `fps=${N / DUR}`, '-frames:v', String(N), `${tmp}/f_%03d.png`])
const files = readdirSync(tmp).sort()
if (files.length !== N) throw new Error(`${files.length} frames, ${N} expected`)
const job = async (f, i) => {
  const id = String(i).padStart(3, '0'), fine = { sigma: 0.7, m1: 0.4, m2: 1.2 }
  await sharp(`${tmp}/${f}`).sharpen(fine).webp({ quality: 74, effort: 5, smartSubsample: true }).toFile(`public/frames/d_${id}.webp`)
  await sharp(`${tmp}/${f}`).extract({ left: Math.round(1920 * 0.47 - 405), top: 0, width: 810, height: 1080 }).resize({ height: 960 }).sharpen(fine).webp({ quality: 58, effort: 5, smartSubsample: true }).toFile(`public/frames/m_${id}.webp`)
}
for (let i = 0; i < files.length; i += 8) await Promise.all(files.slice(i, i + 8).map((f, k) => job(f, i + k)))
console.log(files.length, 'frames')
