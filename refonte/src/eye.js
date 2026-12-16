// « Essayez un regard » : an eye drawn line by line, like the eye of the logo.
// Each lash is a small spring: the pointer brushes it aside and it swings back.
// Choosing a style re-draws the lashes (length, density, fans, spikes, curl),
// a click makes the eye blink, and the iris follows the pointer.
import gsap from 'gsap'

// what each style does to the lashes
export const STYLES = {
  naturel: { len: .78, density: .62, strands: 1, spread: 0, spikes: 0, curl: .35, width: 1.9, lift: 0, dark: .9 },
  mixte: { len: .9, density: .82, strands: 2.2, spread: .1, spikes: 0, curl: .42, width: 1.3, lift: 0, dark: .95 },
  volume: { len: 1, density: 1, strands: 4, spread: .16, spikes: 0, curl: .48, width: 1, lift: 0, dark: 1 },
  mega: { len: 1.06, density: 1, strands: 6.5, spread: .22, spikes: 0, curl: .5, width: .85, lift: 0, dark: 1 },
  wispy: { len: .96, density: 1, strands: 3.4, spread: .14, spikes: 1, curl: .45, width: .95, lift: 0, dark: 1 },
  rehaussement: { len: .62, density: .55, strands: 1, spread: 0, spikes: 0, curl: 1, width: 1.7, lift: 1, dark: .8 },
}
const KEYS = ['len', 'density', 'strands', 'spread', 'spikes', 'curl', 'width', 'lift', 'dark']

export function initEye(canvas, wrap) {
  const ctx = canvas.getContext('2d')
  const N = 96 // roots along the upper lid
  const rnd = (i, s = 1) => { const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x) }
  const lashes = Array.from({ length: N }, (_, i) => ({
    t: .06 + (i / (N - 1)) * .9 + (rnd(i) - .5) * .006,
    keep: rnd(i, 2),              // compared with the density to decide if this root shows
    jit: (rnd(i, 3) - .5) * .12,  // each lash its own angle
    lj: .88 + rnd(i, 4) * .24,    // and its own length
    spike: i % 7 === 3 ? 1 : 0,   // wispy: one root in seven carries a long spike
    a: 0, v: 0,                   // spring: bend angle and its speed
    vis: 0,
  }))
  const P = { ...STYLES.volume }
  const target = { ...STYLES.volume }
  let open = 1
  const gaze = { x: 0, y: 0, tx: 0, ty: 0 }

  let W = 0, H = 0, dpr = 1
  const size = () => {
    dpr = Math.min(devicePixelRatio, 2)
    W = wrap.clientWidth; H = wrap.clientHeight
    canvas.width = W * dpr; canvas.height = H * dpr
  }
  size()
  addEventListener('resize', size)

  // pointer, in canvas pixels, with its speed
  const m = { x: -999, y: -999, vx: 0, vy: 0, in: false }
  const move = (e) => {
    const r = canvas.getBoundingClientRect()
    const x = e.clientX - r.left, y = e.clientY - r.top
    if (m.in) { m.vx = x - m.x; m.vy = y - m.y }
    m.x = x; m.y = y; m.in = true
  }
  wrap.addEventListener('pointermove', move)
  wrap.addEventListener('pointerdown', (e) => { move(e); blink() })
  wrap.addEventListener('pointerleave', () => { m.in = false; m.x = m.y = -999 })

  function blink() {
    gsap.killTweensOf(state)
    gsap.timeline()
      .to(state, { open: 0, duration: .11, ease: 'power2.in' })
      .to(state, { open: 1, duration: .32, ease: 'power2.out' })
  }
  const state = { open: 1 }
  // the eye blinks on its own now and then
  const autoBlink = () => { if (visible) blink(); gsap.delayedCall(3 + Math.random() * 4, autoBlink) }
  gsap.delayedCall(3, autoBlink)

  // eye geometry, from the canvas size
  const geo = () => {
    const ew = Math.min(W * .74, H * 1.45)
    const cx = W * .5, cy = H * .56
    const A = { x: cx - ew / 2, y: cy + ew * .02 }   // inner corner
    const B = { x: cx + ew / 2, y: cy - ew * .05 }   // outer corner, slightly lifted
    return { ew, cx, cy, A, B }
  }
  // the upper lid is a cubic from A to B; its height follows the opening
  const upper = (g, o) => {
    const h = g.ew * .36 * o
    return [g.A, { x: g.A.x + g.ew * .22, y: g.A.y - h * 1.05 }, { x: g.B.x - g.ew * .3, y: g.B.y - h * .95 }, g.B]
  }
  const lower = (g) => [g.A, { x: g.A.x + g.ew * .3, y: g.A.y + g.ew * .2 }, { x: g.B.x - g.ew * .25, y: g.B.y + g.ew * .17 }, g.B]
  const bez = (p, t) => {
    const u = 1 - t
    return {
      x: u * u * u * p[0].x + 3 * u * u * t * p[1].x + 3 * u * t * t * p[2].x + t * t * t * p[3].x,
      y: u * u * u * p[0].y + 3 * u * u * t * p[1].y + 3 * u * t * t * p[2].y + t * t * t * p[3].y,
    }
  }
  const tan = (p, t) => {
    const u = 1 - t
    return {
      x: 3 * u * u * (p[1].x - p[0].x) + 6 * u * t * (p[2].x - p[1].x) + 3 * t * t * (p[3].x - p[2].x),
      y: 3 * u * u * (p[1].y - p[0].y) + 6 * u * t * (p[2].y - p[1].y) + 3 * t * t * (p[3].y - p[2].y),
    }
  }
  const curve = (p) => { ctx.moveTo(p[0].x, p[0].y); ctx.bezierCurveTo(p[1].x, p[1].y, p[2].x, p[2].y, p[3].x, p[3].y) }
  const rot = (v, a) => ({ x: v.x * Math.cos(a) - v.y * Math.sin(a), y: v.x * Math.sin(a) + v.y * Math.cos(a) })

  let visible = false
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(wrap)

  function frame() {
    if (!visible) return
    // ease every parameter toward the chosen style
    for (const k of KEYS) P[k] += (target[k] - P[k]) * .09
    open = state.open
    const fg = getComputedStyle(document.documentElement).getPropertyValue('--fg').trim() || '#1b0f24'

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    const g = geo()
    const up = upper(g, open), lo = lower(g)
    const unit = g.ew / 620 // everything scales with the eye

    ctx.strokeStyle = fg
    ctx.fillStyle = fg
    ctx.lineCap = 'round'

    // the crease above the lid
    ctx.globalAlpha = .45
    ctx.lineWidth = 1.2 * unit
    ctx.beginPath()
    curve(upper({ ...g, A: { x: g.A.x + g.ew * .08, y: g.A.y - g.ew * .1 }, B: { x: g.B.x - g.ew * .02, y: g.B.y - g.ew * .1 } }, 1.08))
    ctx.stroke()
    ctx.globalAlpha = 1

    // iris, clipped by the lids, looking at the pointer
    if (open > .04) {
      ctx.save()
      ctx.beginPath(); curve(up)
      ctx.bezierCurveTo(lo[2].x, lo[2].y, lo[1].x, lo[1].y, lo[0].x, lo[0].y)
      ctx.clip()
      if (m.in) {
        gaze.tx = gsap.utils.clamp(-1, 1, (m.x - g.cx) / (g.ew * .6))
        gaze.ty = gsap.utils.clamp(-1, 1, (m.y - g.cy) / (g.ew * .4))
      } else { gaze.tx *= .98; gaze.ty *= .98 }
      gaze.x += (gaze.tx - gaze.x) * .08; gaze.y += (gaze.ty - gaze.y) * .08
      // the white of the eye, softly shaded under the lid
      const sc = ctx.createLinearGradient(0, g.cy - g.ew * .3, 0, g.cy + g.ew * .2)
      sc.addColorStop(0, '#d9cbe8'); sc.addColorStop(.45, '#f7f2fb'); sc.addColorStop(1, '#ece3f4')
      ctx.fillStyle = sc
      ctx.fillRect(g.A.x, g.cy - g.ew * .4, g.ew, g.ew * .7)
      const ir = g.ew * .165
      const ix = g.cx + gaze.x * g.ew * .14, iy = g.cy + g.ew * .02 + gaze.y * g.ew * .05
      const grad = ctx.createRadialGradient(ix, iy, ir * .2, ix, iy, ir)
      grad.addColorStop(0, '#120a18'); grad.addColorStop(.45, '#2a1638'); grad.addColorStop(.8, '#4b2a66'); grad.addColorStop(1, '#120a18')
      ctx.fillStyle = grad
      ctx.beginPath(); ctx.arc(ix, iy, ir, 0, Math.PI * 2); ctx.fill()
      ctx.fillStyle = '#050307'
      ctx.beginPath(); ctx.arc(ix, iy, ir * .36, 0, Math.PI * 2); ctx.fill()
      // the ring light, caught in the eye
      ctx.strokeStyle = 'rgba(246,234,255,.95)'
      ctx.lineWidth = 2.4 * unit
      ctx.beginPath(); ctx.arc(ix + ir * .28, iy - ir * .3, ir * .2, 0, Math.PI * 2); ctx.stroke()
      ctx.restore()
      ctx.strokeStyle = fg; ctx.fillStyle = fg
    }

    // lower lid and its few short lashes
    ctx.lineWidth = 1.4 * unit
    ctx.beginPath(); curve(open > .04 ? lo : up); ctx.stroke()
    if (open > .3) {
      ctx.lineWidth = .9 * unit
      ctx.globalAlpha = .55 * open
      for (let i = 0; i < 26; i++) {
        const t = .2 + (i / 25) * .74
        const p = bez(lo, t), d = tan(lo, t), l = Math.hypot(d.x, d.y)
        const n = { x: -d.y / l, y: d.x / l } // points down, out of the eye
        const L = g.ew * (.022 + .02 * t) * (1 + P.len * .3)
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + n.x * L + d.x / l * L * .3, p.y + n.y * L + d.y / l * L * .3); ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    // the upper lid line, drawn heavier like a liner
    ctx.lineWidth = 3 * unit
    ctx.beginPath(); curve(up); ctx.stroke()

    // lashes
    const pr = 70 * unit // pointer reach
    const flip = open * 1.7 - .7 // when the eye closes the lashes fall downward
    for (let i = 0; i < N; i++) {
      const L0 = lashes[i]
      const show = gsap.utils.clamp(0, 1, (P.density - L0.keep) * 8 + 1)
      L0.vis += (show - L0.vis) * .15
      if (L0.vis < .02) continue
      const t = L0.t
      const root = bez(up, t), d = tan(up, t), dl = Math.hypot(d.x, d.y)
      // outward normal of the lid (up), leaning toward the outer corner as t grows
      let dir = { x: d.y / dl, y: -d.x / dl }
      dir = rot(dir, (t - .45) * .9 * (1 - P.lift * .6) + L0.jit)
      dir.y *= flip
      // length profile: short at the inner corner, longest just before the outer one
      const prof = Math.sin(Math.min(1, t * 1.15) * Math.PI * .5) * (1 - Math.max(0, t - .88) * 2.2)
      const L = g.ew * .17 * P.len * (.35 + .65 * prof) * L0.lj * (1 + L0.spike * P.spikes * .55)

      // spring toward 0, pushed by the pointer
      const mid = { x: root.x + dir.x * L * .6, y: root.y + dir.y * L * .6 }
      const dx = m.x - mid.x, dy = m.y - mid.y, dist = Math.hypot(dx, dy)
      if (dist < pr) {
        const side = Math.sign(dx * dir.y - dy * dir.x) || 1
        const f = (1 - dist / pr)
        L0.v += side * f * .045 + (m.vx * dir.y - m.vy * dir.x) * f * .0025
      }
      L0.v += -L0.a * .06
      L0.v *= .86
      L0.a += L0.v

      const strands = Math.max(1, P.strands * (L0.spike && P.spikes > .5 ? .5 : 1))
      const kmax = Math.ceil(strands)
      const w0 = P.width * unit * (L0.spike ? 1 + P.spikes * .5 : 1)
      for (let k = 0; k < kmax; k++) {
        const a = Math.min(1, strands - k)
        if (a <= 0) continue
        const off = kmax > 1 ? (k / (kmax - 1) - .5) * P.spread * 2 : 0
        const dd = rot(dir, off + L0.a * .4)
        const lk = L * (kmax > 1 ? .9 + .1 * Math.cos(off * 9) : 1)
        // straight from the root, then the curl lifts the tip up and back
        const c1 = { x: root.x + dd.x * lk * .48, y: root.y + dd.y * lk * .48 }
        const tipDir = rot(dd, -(P.curl * .95 + L0.a) * (dd.x >= 0 ? 1 : -1) * Math.sign(flip || 1))
        const tip = { x: c1.x + tipDir.x * lk * .58, y: c1.y + tipDir.y * lk * .58 - P.lift * lk * .2 * flip }
        ctx.globalAlpha = a * L0.vis * P.dark
        // tapered: thick at the root, a hair at the tip
        let px = root.x, py = root.y
        for (let s = 1; s <= 4; s++) {
          const u = s / 4, v = 1 - u
          const x = v * v * root.x + 2 * v * u * c1.x + u * u * tip.x, y = v * v * root.y + 2 * v * u * c1.y + u * u * tip.y
          ctx.lineWidth = w0 * (1.5 - u * 1.25)
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke()
          px = x; py = y
        }
      }
    }
    ctx.globalAlpha = 1
    m.vx *= .5; m.vy *= .5
  }

  return {
    render: frame,
    set(name) {
      Object.assign(target, STYLES[name])
      // the lashes ruffle a little when they change
      lashes.forEach((l, i) => (l.v += Math.sin(i * 1.7) * .05))
    },
    blink,
  }
}
