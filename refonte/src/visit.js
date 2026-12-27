// The salon visit: one continuous camera move, driven by the scroll.
//
// The film position is a single number:
//   0 → 1  the doors open, the camera walks in        (frames a)
//   1 → 2  from the wide view to the treatment bed    (frames b)
//   2 → 3  pan along the black wall, bed → table      (pano_bed)
//   3 → 4  pan along the same wall, table → neon      (pano_neon)
// At each stop the film gives way to the original 2.7K picture (still_*), much finer than a frame.
// It only moves in the gaps between two stops, so nothing moves behind a text being read.
import gsap from 'gsap'

const $ = (s, c = document) => c.querySelector(s)
const $$ = (s, c = document) => [...c.querySelectorAll(s)]
const clamp = gsap.utils.clamp
const smooth = (k) => { k = clamp(0, 1, k); return k * k * (3 - 2 * k) }
const mix = (a, b, k) => a + (b - a) * k

const RATIO = 16 / 9
const CROP = 0.75 / RATIO            // width of the phone crop, in picture widths
const OVERLAP = 0.4                  // of the two pictures in a panorama
const FOCAL = { door: 0.5, salon: 0.548, bed: 0.62, table: 0.2, neon: 0.735 } // what a narrow screen must keep in view
const DOORS_OPEN = 0.36              // film position where the doors have finished opening
const CLIP = { a: 112, b: 116 }

export function createVisit(lenis) {
  const root = $('#visit'), stage = $('#stage'), canvas = $('#film'), ctx = canvas.getContext('2d', { alpha: false })
  const hud = $('#hud'), pins = $$('.pin', hud), spot = $('#spot')
  const shades = Object.fromEntries($$('[data-shade]', stage).map((e) => [e.dataset.shade, e]))
  const phone = innerWidth / innerHeight < 0.75
  const reduced = matchMedia('(prefers-reduced-motion:reduce)').matches
  const set = phone ? 'm' : 'd'

  /* ---------- pictures ---------- */
  const shots = { a: [], b: [] }, panos = {}, stills = {}
  let dirty = true
  const fetchImg = (src) => new Promise((done) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => { dirty = true; done(img) }
    img.onerror = () => done(null)
    img.src = src
  })
  const loadShot = (id, i) => (shots[id][i] ||= { img: null, p: fetchImg(`/visit/${set}_${id}${String(i).padStart(3, '0')}.webp`).then((im) => { shots[id][i].img = im }) }).p
  // coarse to fine, so any position quickly has a picture close by
  const spread = (from, to) => {
    const q = []
    for (let step = 16; step >= 1; step >>= 1) for (let i = from; i < to; i += step) if (!q.includes(i)) q.push(i)
    return q
  }
  const inTurn = async (jobs, lanes = 12) => {
    const next = async () => { while (jobs.length) await jobs.shift()() }
    await Promise.all(Array.from({ length: lanes }, next))
  }
  const doorEnd = Math.ceil(DOORS_OPEN * CLIP.a) + 4
  // what the opening needs ; the rest follows in the background
  async function load(onProgress) {
    let n = 0
    const first = spread(0, doorEnd)
    const half = Math.ceil(first.length / 2)
    // braces matter : a GSAP tween is thenable, returning it would make the opening wait for it
    const all = first.map((i) => loadShot('a', i).then(() => { onProgress(Math.min(1, ++n / half)) }))
    // every other frame is enough to raise the curtain : the rest lands while it lifts
    await Promise.all(all.slice(0, half))
  }
  const loadStill = (n) => fetchImg(`/visit/${set}_still_${n}.webp`).then(async (im) => {
    // decoded ahead, so that its first appearance costs nothing
    await im?.decode().catch(() => {})
    stills[n] = im
    dirty = true
  })
  async function loadRest() {
    await loadStill('door')
    await inTurn(spread(doorEnd, CLIP.a).map((i) => () => loadShot('a', i)))
    await loadStill('salon')
    await Promise.all(['bed', 'neon'].map((n) => fetchImg(`/visit/${set}_${n}.webp`).then((im) => { panos[n] = im })))
    await inTurn(spread(0, CLIP.b).map((i) => () => loadShot('b', i)))
  }
  const nearest = (id, i) => {
    for (let r = 0; r < CLIP[id]; r++) for (const j of [i - r, i + r]) if (shots[id][j]?.img) return shots[id][j].img
    return null
  }

  /* ---------- where the film stands for a given scroll ---------- */
  let vh = 1, top = 0, keys = []
  const film = { intro: 0 }
  function measure() {
    vh = stage.offsetHeight
    const d = Math.min(devicePixelRatio, 2, Math.max(1, 2720 / canvas.clientWidth))
    const w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    top = root.getBoundingClientRect().top + scrollY
    const box = (s) => { const r = $(s).getBoundingClientRect(); return { a: r.top + scrollY - top, b: r.bottom + scrollY - top } }
    const salon = box('#salon'), carte = box('#carte'), academy = box('#academie'), studio = box('#studio')
    // each pair is a hold : [scroll in, scroll out, film position]
    keys = [
      [0, 0, 0],
      [salon.a, salon.b - vh, 1],
      [carte.a - vh * 0.45, carte.b - vh * 0.55, 2],
      [academy.a - vh * 0.45, academy.b - vh * 0.55, 3],
      [studio.a - vh * 0.45, root.offsetHeight, 4],
    ]
    dirty = true
  }
  function target(y) {
    for (let k = 1; k < keys.length; k++) {
      const from = keys[k - 1][1], to = keys[k][0]
      if (y <= to) {
        const t = clamp(0, 1, (y - from) / (to - from))
        // the walk in already has its own easing in the clip : it follows the scroll directly
        return k === 1 ? mix(film.intro, 1, t) : keys[k - 1][2] + smooth(t)
      }
      if (y <= keys[k][1]) return keys[k][2]
    }
    return 4
  }

  /* ---------- drawing ---------- */
  const look = { x: 0, y: 0, tx: 0, ty: 0 }
  let jumpFx = null
  // draws a picture so that `centre` (in its own width) sits in the middle of the canvas
  function put(img, centre, zoom, alpha = 1) {
    const cw = canvas.width, ch = canvas.height, r = img.naturalWidth / img.naturalHeight
    const h = Math.max(ch, r < RATIO - 0.1 ? cw / r : cw / RATIO) * zoom, w = h * r
    const half = cw / 2 / w
    const c = clamp(half, 1 - half, centre - look.x / w)
    ctx.globalAlpha = alpha
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, cw / 2 - c * w, clamp(ch - h, 0, (ch - h) / 2 + look.y), w, h)
  }
  function drawClip(id, p, zoom, alpha = 1) {
    const i = Math.round(clamp(0, 1, p) * (CLIP[id] - 1)), img = nearest(id, i)
    if (i !== lastFrame) ahead(id, i)
    if (!img) return false
    const f = id === 'a' ? [FOCAL.door, FOCAL.salon] : [FOCAL.salon, FOCAL.bed]
    // a phone crop is already centred on the subject
    put(img, phone ? 0.5 : mix(f[0], f[1], smooth(p)), zoom, alpha)
    return true
  }
  function drawPano(name, p, zoom, alpha = 1) {
    const img = panos[name]
    if (!img) return false
    const total = 2 - OVERLAP, shift = 1 - OVERLAP
    const h = Math.max(canvas.height, canvas.width / RATIO) * zoom
    const half = canvas.width / 2 / (h * RATIO)
    const inside = (f) => clamp(half, 1 - half, f)
    const left = inside(FOCAL.table), right = shift + inside(name === 'bed' ? FOCAL.bed : FOCAL.neon)
    put(img, mix(left, right, p) / total, zoom, alpha)
    return true
  }
  // frames about to be shown are decoded off the main thread, in the direction of travel
  let lastFrame = 0
  function ahead(id, i) {
    const way = i >= lastFrame ? 1 : -1
    lastFrame = i
    for (let k = 1; k <= 5; k++) shots[id][i + k * way]?.img?.decode().catch(() => {})
  }
  // the original picture takes over as the camera comes to rest
  function drawStill(name, focal, near, zoom) {
    const img = stills[name]
    if (img && near > 0.01) put(img, phone ? 0.5 : focal, zoom, near)
  }
  const rest = (f, stop, width) => smooth((1 - Math.abs(f - stop) / width) * 1.25)
  function drawFilm(f, zoom) {
    if (f <= 1) {
      const ok = drawClip('a', f, zoom)
      drawStill('door', mix(FOCAL.door, FOCAL.salon, smooth(DOORS_OPEN)), rest(f, DOORS_OPEN, 0.03), zoom)
      drawStill('salon', FOCAL.salon, rest(f, 1, 0.05), zoom)
      return ok
    }
    if (f < 1.94) {
      const ok = drawClip('b', f - 1, zoom)
      drawStill('salon', FOCAL.salon, rest(f, 1, 0.04), zoom)
      return ok
    }
    // the clip hands over to the panorama on the same framing
    if (f <= 2) { const ok = drawClip('b', f - 1, zoom); return drawPano('bed', 1, zoom, ok ? (f - 1.94) / 0.06 : 1) || ok }
    if (f <= 3) return drawPano('bed', 3 - f, zoom) || drawClip('b', 1, zoom)
    return drawPano('neon', f - 3, zoom) || drawPano('bed', 0, zoom)
  }

  /* ---------- the room as a menu ---------- */
  let hudOn = false
  function placePins() {
    const cw = canvas.clientWidth, ch = canvas.clientHeight, h = Math.max(ch, cw / RATIO) * ZOOM, w = h * RATIO
    const half = cw / 2 / w, c = clamp(half, 1 - half, FOCAL.salon)
    pins.forEach((p) => {
      const x = cw / 2 + (p.dataset.x - c) * w, y = clamp(ch - h, 0, (ch - h) / 2) + p.dataset.y * h
      p.style.left = x + 'px'
      p.style.top = y + 'px'
      p.hidden = x < 60 || x > cw - 60
    })
  }
  const toHud = (on) => {
    if (on === hudOn) return
    hudOn = on
    hud.classList.toggle('on', on)
    hud.inert = !on
    if (!on) spot.classList.remove('on')
  }
  hud.inert = true
  pins.forEach((p) => {
    const lit = () => {
      spot.style.setProperty('--x', p.style.left)
      spot.style.setProperty('--y', p.style.top)
      spot.classList.add('on')
    }
    const off = () => spot.classList.remove('on')
    p.addEventListener('pointerenter', lit)
    p.addEventListener('pointerleave', off)
    p.addEventListener('focus', lit)
    p.addEventListener('blur', off)
  })

  /* ---------- the loop ---------- */
  const ZOOM = 1.025 // a little spare picture, for the drift that follows the pointer
  let cur = 0, shown = -1
  function shade(f, y) {
    const near = (p, w = 0.45) => smooth(1 - Math.abs(f - p) / w)
    const salon = keys[1]
    shades.door.style.opacity = 1 - smooth(y / (vh * 0.7))
    shades.salon.style.opacity = near(1, 0.12)
    shades.left.style.opacity = Math.max(near(2), near(4))
    shades.right.style.opacity = near(3)
    shades.out.style.opacity = smooth((y - (root.offsetHeight - vh * 1.45)) / (vh * 0.45))
    toHud(!jumpFx && f > 0.97 && f < 1.03 && y > salon[0] - vh * 0.12 && y < salon[1] + vh * 0.12)
  }
  function tick(time, dt) {
    const y = scrollY - top
    if (y > root.offsetHeight || y < -vh) return
    const to = target(y)
    // a short glide behind the scroll : a mouse wheel gives a camera move, not steps
    cur = reduced || Math.abs(to - cur) < 0.0004 ? to : cur + (to - cur) * (1 - Math.exp(-dt / 110))
    look.x += (look.tx - look.x) * 0.06
    look.y += (look.ty - look.y) * 0.06
    const drift = Math.abs(look.tx - look.x) + Math.abs(look.ty - look.y) > 0.05
    if (cur !== shown || dirty || drift || jumpFx) {
      dirty = false
      shown = cur
      if (jumpFx) drawJump()
      else drawFilm(cur, ZOOM)
    }
    shade(cur, y)
  }
  gsap.ticker.add(tick)
  if (!phone && !reduced && matchMedia('(hover:hover)').matches) {
    addEventListener('pointermove', (e) => {
      const m = canvas.width * 0.007
      look.tx = -(e.clientX / innerWidth - 0.5) * 2 * m
      look.ty = -(e.clientY / innerHeight - 0.5) * m
    }, { passive: true })
  }

  /* ---------- a click on a zone : the camera dives into it and arrives at its section ---------- */
  function jump(sel, from) {
    const el = $(sel)
    if (!el || jumpFx) return
    const y = el.getBoundingClientRect().top + scrollY
    if (reduced) return lenis.scrollTo(y, { immediate: true, force: true })
    const still = document.createElement('canvas')
    still.width = canvas.width
    still.height = canvas.height
    still.getContext('2d').drawImage(canvas, 0, 0)
    jumpFx = { still, k: 0, x: from ? from.x : 0.5, y: from ? from.y : 0.5 }
    toHud(false)
    const text = $$('.stop--text > *', root)
    gsap.set(text, { autoAlpha: 0 })
    lenis.scrollTo(y, { immediate: true, force: true })
    cur = target(y - top)
    gsap.to(jumpFx, {
      k: 1, duration: 1.5, ease: 'power2.inOut',
      onComplete: () => { jumpFx = null; dirty = true },
    })
    gsap.to(text, { autoAlpha: 1, duration: 0.9, ease: 'power2.out', delay: 0.85, clearProps: 'opacity,visibility' })
  }
  function drawJump() {
    const { still, k, x, y } = jumpFx, cw = canvas.width, ch = canvas.height
    // arriving picture : still settling while the first one is flown through
    drawFilm(cur, ZOOM * mix(1.22, 1, smooth(k)))
    const a = 1 - smooth((k - 0.3) / 0.45)
    if (a > 0) {
      const z = 1 + Math.pow(k, 1.6) * 2.4
      ctx.globalAlpha = a
      ctx.drawImage(still, cw * x * (1 - z), ch * y * (1 - z), cw * z, ch * z)
    }
    ctx.globalAlpha = 1
  }
  $$('[data-go]', hud).forEach((b) => b.addEventListener('click', () => {
    const pin = b.classList.contains('pin') ? b : pins.find((p) => p.dataset.go === b.dataset.go)
    const hidden = pin.hidden
    // the bed has a real filmed approach : simply let it play
    if (b.dataset.go === '#carte') lenis.scrollTo('#carte', { duration: 2.6, easing: (t) => smooth(t) })
    else jump(b.dataset.go, hidden ? null : { x: parseFloat(pin.style.left) / canvas.clientWidth, y: parseFloat(pin.style.top) / canvas.clientHeight })
  }))

  const resize = () => { measure(); placePins() }
  resize()
  addEventListener('resize', resize)
  new ResizeObserver(resize).observe(root)

  return {
    load, loadRest, jump,
    contains: (sel) => !!$(sel, root) && sel !== '#top',
    // the doors open by themselves, once
    open: () => gsap.to(film, { intro: DOORS_OPEN, duration: reduced ? 0 : 2.8, ease: 'sine.inOut' }),
  }
}
