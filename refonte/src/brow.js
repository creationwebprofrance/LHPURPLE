// The brow, drawn hair by hair (brow lift, microblading) or dot by dot (microshading).
// Everything is generated from one brow shape: a centre line from head to tail
// and a thickness that thins toward the tail.
import gsap from 'gsap'

const NS = 'http://www.w3.org/2000/svg'
// centre line through these points (Catmull-Rom), thickness per x
const SPINE = [[40, 158], [150, 132], [300, 104], [430, 84], [530, 100], [610, 134]]
const thick = (u) => 66 * (1 - u) ** .6 * (u < .1 ? .7 + u * 3 : 1) + 6
const lerp = (a, b, t) => a + (b - a) * t
function spine(u) {
  const n = SPINE.length - 1, f = Math.min(n - 1e-6, u * n), i = Math.floor(f), t = f - i
  const p0 = SPINE[Math.max(0, i - 1)], p1 = SPINE[i], p2 = SPINE[i + 1], p3 = SPINE[Math.min(n, i + 2)]
  const cr = (a, b, c, d) => .5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t)
  return [cr(p0[0], p1[0], p2[0], p3[0]), cr(p0[1], p1[1], p2[1], p3[1])]
}
// a point inside the brow: u along (0 head → 1 tail), v across (-1 top → 1 bottom)
const at = (u, v) => { const [x, y] = spine(u); return [x, y + v * thick(u) / 2] }

let seed = 7
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)

function hairs(mode) {
  seed = mode === 'lift' ? 11 : 7
  const out = []
  const n = mode === 'lift' ? 420 : 300
  for (let i = 0; i < n; i++) {
    const u = Math.pow(rand(), .9), v = rand() * 2 - 1
    const [x, y] = at(u, v)
    // growth direction: straight up at the head, then sweeping toward the tail
    let ang
    if (mode === 'lift') ang = lerp(-1.75, -1.05, u) + (rand() - .5) * .35            // brushed up, laminated
    else ang = u < .14 ? -1.5 + (rand() - .5) * .3 : lerp(-.75, -.12, u) + v * .28 + (rand() - .5) * .18
    const len = (mode === 'lift' ? 34 : 30) * (1 - u * .45) * (.7 + rand() * .5)
    const bend = (mode === 'lift' ? .5 : .35) * (rand() * .6 + .7)
    const x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len
    const cx = (x + x2) / 2 + Math.cos(ang + bend * 2.2) * len * .18, cy = (y + y2) / 2 + Math.sin(ang + bend * 2.2) * len * .18
    out.push({ u, d: `M${x.toFixed(1)} ${y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, w: mode === 'lift' ? 1.9 + rand() * .9 : 1.3 + rand() * .6 })
  }
  return out.sort((a, b) => a.u - b.u)
}
function dots() {
  seed = 3
  const out = []
  for (let i = 0; i < 3400; i++) {
    const u = rand(), v = rand() * 2 - 1
    // ombré : sparse at the head, dense at the tail, soft edges
    if (rand() > .18 + u * .8) continue
    if (Math.abs(v) > .82 && rand() > .4) continue
    const [x, y] = at(u, v)
    out.push({ u, x, y, r: .9 + rand() * 1.3 })
  }
  return out.sort((a, b) => a.u - b.u)
}

export function initBrow(svg) {
  const g = svg.querySelector('#browStrokes')
  const cache = { lift: hairs('lift'), blading: hairs('blading'), shading: dots() }
  let mode = 'blading', tl

  function draw(m, instant) {
    mode = m
    tl?.kill()
    const old = [...g.children]
    const layer = document.createElementNS(NS, 'g')
    if (m === 'shading') {
      layer.innerHTML = cache.shading.map((d) => `<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r.toFixed(2)}"/>`).join('')
    } else {
      layer.innerHTML = cache[m].map((h) => `<path d="${h.d}" stroke-width="${h.w.toFixed(2)}"/>`).join('')
    }
    g.appendChild(layer)
    const items = [...layer.children]
    tl = gsap.timeline()
    if (old.length) tl.to(old, { opacity: 0, duration: .35, ease: 'power2.in', onComplete: () => old.forEach((o) => o.remove()) }, 0)
    if (instant) return
    if (m === 'shading') {
      tl.from(items, { scale: 0, transformOrigin: 'center', opacity: 0, duration: .5, ease: 'back.out(3)', stagger: { each: 1.6 / items.length } }, .15)
    } else {
      items.forEach((p) => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l })
      tl.to(items, { strokeDashoffset: 0, duration: .45, ease: 'power2.out', stagger: { each: 1.8 / items.length } }, .15)
    }
  }
  return { draw, get mode() { return mode } }
}
