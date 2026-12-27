// The salon visit: one continuous camera move, driven by the scroll.
//
// The film position is a single number:
//   0 → 1  the doors open, the camera walks in        (frames a)
//   1 → 2  from the wide view to the treatment bed    (frames b)
//   2 → 3  pan along the black wall, bed → table      (pano_bed)
//   3 → 4  pan along the same wall, table → neon      (pano_neon)
// At each stop the film gives way to the original 2.7K picture (still_*), much finer than a frame.
// A phone has its own staging : the picture sits in the upper part of the screen above the text,
// and the room is explored by hand : a swipe left or right turns the camera from one zone to the next.
// It only moves in the gaps between two stops, so nothing moves behind a text being read.
import gsap from 'gsap'

const $ = (s, c = document) => c.querySelector(s)
const $$ = (s, c = document) => [...c.querySelectorAll(s)]
const clamp = gsap.utils.clamp
const smooth = (k) => { k = clamp(0, 1, k); return k * k * (3 - 2 * k) }
const mix = (a, b, k) => a + (b - a) * k

const RATIO = 16 / 9
const CROP = 0.75 / RATIO            // width of the phone crop, in picture widths
const CUT = { a: [0.5, 0.548], b: [0.68, 0.62] } // centre of the phone crops, start and end of each clip (see visit.mjs)
// the zones of the room on a phone, from left to right : where the view is centred for each
const ZONES = [
  { go: '#academie', c: 0.21, label: "Découvrir l'académie" },
  { go: '#studio', c: 0.548, label: 'Découvrir le studio' },
  { go: '#carte', c: 0.72, label: 'Voir les prestations' },
]
const LEAVE = 0.68 // the approach to the bed was filmed from here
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
  root.classList.toggle('is-phone', phone)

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
  // the phone pans across the whole room : it needs the full picture there
  const loadStill = (n) => fetchImg(`/visit/${n === 'salon' ? 'd' : set}_still_${n}.webp`).then(async (im) => {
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
    const d = Math.min(devicePixelRatio, phone ? 2.5 : 2, Math.max(1, 2720 / canvas.clientWidth))
    const w = Math.round(canvas.clientWidth * d), h = Math.round(canvas.clientHeight * d)
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h }
    if (phone) {
      // never so small that the 3:4 crops would leave a gap on the sides ; a wider screen gives the picture more room
      small = Math.min(1, Math.max(0.62, w / h / 0.74))
      start = 0.47 + (small - 0.62) * 0.42
      root.style.setProperty('--start', (start * 100).toFixed(1))
    }
    top = root.getBoundingClientRect().top + scrollY
    const box = (s) => { const r = $(s).getBoundingClientRect(); return { a: r.top + scrollY - top, b: r.bottom + scrollY - top } }
    const salon = box('#salon'), carte = box('#carte'), academy = box('#academie'), studio = box('#studio')
    // each pair is a hold : [scroll in, scroll out, film position]
    keys = phone ? [
      // the text comes up from below like a sheet : the camera travels while the picture is uncovered
      [0, 0, 0],
      [salon.a, salon.b - vh, 1],
      [carte.a - vh * 0.3, carte.b - vh * 0.6, 2],
      [academy.a - vh * 0.3, academy.b - vh * 0.6, 3],
      [studio.a - vh * 0.3, root.offsetHeight, 4],
    ] : [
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

  const turn = { c: ZONES[1].c, held: false }
  // where the view is centred in the wide picture, on a phone
  function panAt(y) {
    // the visitor's own choice, until the scroll moves on towards the bed
    const p = clamp(0, 1, (y - keys[1][0]) / (keys[1][1] - keys[1][0]))
    return mix(turn.c, LEAVE, smooth((p - 0.5) / 0.45))
  }

  /* ---------- drawing ---------- */
  // on a phone the picture may be shorter than the screen (box, in screen heights) and lifted (rise)
  let box = 1, rise = 0, pan = 0.548, small = 0.62, start = 0.47 // start : where the text begins, in screen heights
  function frame(f) {
    if (!phone) return
    const at = (k) => (k < 1 ? mix(Math.max(0.9, small), small, smooth((k - 0.45) / 0.55)) : k < 2 ? small : mix(small, Math.max(small, 0.8), Math.sin(Math.PI * (k - Math.floor(k))) ** 2))
    box = Math.min(1, at(f))
    // the picture is lifted until its subject clears the text : the heads on the table, then the neon
    const table = 0.902 * small - start + 0.015, neon = Math.min(0.769 * small - start + 0.05, 0.225 * small - 0.075)
    const room = clamp(0, 0.16, small - 0.64)
    rise = f < 1 ? room * smooth((f - 0.45) / 0.55) : f < 2 ? room * (1 - smooth(f - 1)) : f < 3 ? table * smooth(f - 2) : mix(table, neon, smooth(f - 3))
  }
  const look = { x: 0, y: 0, tx: 0, ty: 0 }
  let jumpFx = null
  // draws a picture so that `centre` (in its own width) sits in the middle of the canvas
  function put(img, centre, zoom, alpha = 1) {
    const cw = canvas.width, ch = canvas.height, r = img.naturalWidth / img.naturalHeight
    const h = Math.max(ch * box, r < RATIO - 0.1 ? cw / r : cw / RATIO) * zoom, w = h * r
    const half = cw / 2 / w
    const c = clamp(half, 1 - half, centre - look.x / w)
    ctx.globalAlpha = alpha
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(img, cw / 2 - c * w, phone ? (box === 1 ? (ch - h) / 2 : -rise * ch) : clamp(ch - h, 0, (ch - h) / 2 + look.y), w, h)
  }
  const inCrop = (want, cut) => 0.5 + (want - cut) / CROP
  function drawClip(id, p, zoom, alpha = 1) {
    const i = Math.round(clamp(0, 1, p) * (CLIP[id] - 1)), img = nearest(id, i)
    if (i !== lastFrame) ahead(id, i)
    if (!img) return false
    const f = id === 'a' ? [FOCAL.door, FOCAL.salon] : [FOCAL.salon, FOCAL.bed]
    if (phone) {
      // the crop already follows the subject : only the difference is left to apply
      const want = id === 'a' ? mix(0.5, 0.548, smooth((p - DOORS_OPEN) / (1 - DOORS_OPEN))) : mix(pan, FOCAL.bed, smooth(p))
      put(img, inCrop(want, mix(CUT[id][0], CUT[id][1], smooth(p))), zoom, alpha)
    } else put(img, mix(f[0], f[1], smooth(p)), zoom, alpha)
    return true
  }
  function drawPano(name, p, zoom, alpha = 1) {
    const img = panos[name]
    if (!img) return false
    const total = 2 - OVERLAP, shift = 1 - OVERLAP
    const h = Math.max(canvas.height * box, canvas.width / RATIO) * zoom
    const half = canvas.width / 2 / (h * RATIO)
    const inside = (f) => clamp(half, 1 - half, f)
    const left = inside(FOCAL.table), right = shift + inside(name === 'bed' ? FOCAL.bed : phone ? 0.713 : FOCAL.neon)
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
    if (img && near > 0.01) put(img, phone && name === 'door' ? inCrop(0.5, mix(CUT.a[0], CUT.a[1], smooth(DOORS_OPEN))) : phone ? pan : focal, zoom, near)
  }
  const rest = (f, stop, width) => smooth((1 - Math.abs(f - stop) / width) * 1.25)
  function drawFilm(f, zoom) {
    frame(f)
    if (!phone) return drawAt(f, zoom)
    ctx.globalAlpha = 1
    ctx.fillStyle = '#0b0a0c'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    const ok = drawAt(f, zoom)
    // the lower edge of the picture melts into the page
    if (box < 1) {
      const end = (box - rise) * canvas.height, deep = canvas.height * (0.14 + 0.06 * clamp(0, 1, f - 1))
      const g = ctx.createLinearGradient(0, end - deep, 0, end)
      g.addColorStop(0, 'rgba(11,10,12,0)')
      g.addColorStop(0.55, 'rgba(11,10,12,.62)')
      g.addColorStop(1, 'rgba(11,10,12,1)')
      ctx.globalAlpha = 1
      ctx.fillStyle = g
      ctx.fillRect(0, end - deep, canvas.width, canvas.height - end + deep)
    }
    return ok
  }
  function drawAt(f, zoom) {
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
  const tabs = $$('.hud__nav button', hud), enter = $('#hudGo'), enterText = $('span', enter)
  let zone = -1
  const nearestZone = (c) => ZONES.reduce((b, z, k) => (Math.abs(z.c - c) < Math.abs(ZONES[b].c - c) ? k : b), 0)
  // width of the whole picture on the phone's screen
  const roomWidth = () => canvas.clientHeight * box * ZOOM * RATIO
  // the markers ride on the picture ; the zone the camera faces is the one named, here and in the panel below
  function ridePins() {
    const cw = canvas.clientWidth, ch = canvas.clientHeight, w = roomWidth(), h = w / RATIO, half = cw / 2 / w
    const c = clamp(half, 1 - half, pan)
    pins.forEach((p) => {
      const x = cw / 2 + ((p.dataset.mx || p.dataset.x) - c) * w, off = Math.abs(x / cw - 0.5)
      p.style.left = x + 'px'
      p.style.top = (box === 1 ? (ch - h) / 2 : -rise * ch) + p.dataset.my * h + 'px'
      p.style.opacity = 1 - smooth((off - 0.36) / 0.1)
      p.style.visibility = off > 0.45 ? 'hidden' : 'inherit'
    })
    const now = nearestZone(pan)
    if (now === zone) return
    zone = now
    const z = ZONES[zone]
    pins.forEach((p) => p.classList.toggle('is-near', p.dataset.go === z.go))
    tabs.forEach((t) => { t.classList.toggle('on', t.dataset.go === z.go); t.setAttribute('aria-pressed', t.dataset.go === z.go) })
    enter.dataset.go = z.go
    enterText.textContent = z.label
  }
  let nudge = null
  function turnTo(k, duration = 0.9) {
    nudge?.kill()
    gsap.to(turn, { c: ZONES[clamp(0, ZONES.length - 1, k)].c, duration: reduced ? 0 : duration, ease: 'power3.out', overwrite: true })
  }
  if (phone) {
    // vertical moves stay with the browser (touch-action: pan-y), horizontal ones turn the camera
    let from = null, moved = false
    hud.addEventListener('pointerdown', (e) => {
      moved = false // a touch swipe sends no click : the next tap must not be taken for its end
      if (!hudOn || e.target.closest('.hud__foot')) return
      nudge?.kill()
      gsap.killTweensOf(turn)
      moved = false
      from = { id: e.pointerId, x: e.clientX, c: turn.c, zone: nearestZone(turn.c), lastX: e.clientX, t: e.timeStamp, v: 0 }
    })
    hud.addEventListener('pointermove', (e) => {
      if (!from || e.pointerId !== from.id) return
      const dx = e.clientX - from.x
      if (!moved && Math.abs(dx) > 8) {
        moved = turn.held = true
        hud.setPointerCapture(e.pointerId)
        hud.classList.add('was-turned')
      }
      if (!moved) return
      const dt = Math.max(1, e.timeStamp - from.t)
      from.v = from.v * 0.6 + ((e.clientX - from.lastX) / dt) * 0.4
      from.lastX = e.clientX
      from.t = e.timeStamp
      // past the last wall the picture resists instead of stopping dead
      const c = from.c - dx / roomWidth(), a = ZONES[0].c, b = ZONES[ZONES.length - 1].c
      turn.c = c < a ? a - (a - c) * 0.25 : c > b ? b + (c - b) * 0.25 : c
    })
    const release = (e) => {
      if (!from || e.pointerId !== from.id) return
      const flick = Math.abs(from.v) > 0.35 ? -Math.sign(from.v) : 0
      const near = nearestZone(turn.c)
      // a quick flick always reaches the next zone, a slow drag settles on the closest
      turnTo(flick && near === from.zone ? near + flick : near, 0.75)
      from = null
      turn.held = false
    }
    hud.addEventListener('pointerup', release)
    hud.addEventListener('pointercancel', release)
    // the end of a swipe is not a tap on a marker
    hud.addEventListener('click', (e) => { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false } }, true)
  }
  function placePins() {
    if (phone) return ridePins()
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
    if (on && phone) {
      ridePins()
      // once, the camera sways a little : the room can be turned
      if (!nudge && !reduced && !hud.classList.contains('was-turned')) {
        nudge = gsap.timeline({ delay: 0.7 })
          .to(turn, { c: '-=0.07', duration: 0.8, ease: 'sine.inOut' })
          .to(turn, { c: '+=0.12', duration: 1.1, ease: 'sine.inOut' })
          .to(turn, { c: ZONES[1].c, duration: 0.9, ease: 'sine.inOut' })
      }
    }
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
    // on a phone the text brings its own ground
    shades.left.style.opacity = phone ? 0 : Math.max(near(2), near(4))
    shades.right.style.opacity = phone ? 0 : near(3)
    shades.out.style.opacity = smooth((y - (root.offsetHeight - vh * 1.45)) / (vh * 0.45))
    toHud(!jumpFx && f > 0.97 && f < 1.03 && y > salon[0] - vh * 0.12 && y < salon[1] + vh * 0.12)
  }
  function tick(time, dt) {
    const y = scrollY - top
    if (y > root.offsetHeight || y < -vh) return
    const to = target(y)
    // a short glide behind the scroll : a mouse wheel gives a camera move, not steps
    cur = reduced || Math.abs(to - cur) < 0.0004 ? to : cur + (to - cur) * (1 - Math.exp(-dt / 110))
    if (phone) {
      const wide = panAt(y), was = pan
      // under the finger the picture follows at once, otherwise it glides
      pan = reduced || turn.held || Math.abs(wide - pan) < 0.0003 ? wide : pan + (wide - pan) * (1 - Math.exp(-dt / 110))
      if (pan !== was) dirty = true
      if (hudOn) ridePins()
      // coming back into the room, the camera faces the side one comes from
      else if (!turn.held && cur > 1.05) turn.c = ZONES[2].c
      else if (!turn.held && cur < 0.9) turn.c = ZONES[1].c
    }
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
    pan = panAt(y - top)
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
    // on a phone the three buttons turn the camera, the main one goes in
    if (phone && tabs.includes(b)) {
      hud.classList.add('was-turned')
      return turnTo(ZONES.findIndex((z) => z.go === b.dataset.go))
    }
    const pin = b.classList.contains('pin') ? b : pins.find((p) => p.dataset.go === b.dataset.go)
    const hidden = pin.hidden || pin.style.visibility === 'hidden'
    // the bed has a real filmed approach : simply let it play
    if (b.dataset.go === '#carte') lenis.scrollTo('#carte', { duration: phone ? 3.4 : 2.6, easing: (t) => smooth(t) })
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
