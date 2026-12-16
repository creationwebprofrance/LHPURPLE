import './style.css'
import '@fontsource/italiana'
import '@fontsource-variable/bodoni-moda/opsz-italic.css'
import '@fontsource-variable/manrope'
import '@fontsource/sacramento'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { initHero } from './hero.js'
import { initEye } from './eye.js'
import { initBrow } from './brow.js'

// the eye always opens on the hero, never where the last visit stopped
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
scrollTo(0, 0)

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
const $ = (s, c = document) => c.querySelector(s)
const $$ = (s, c = document) => [...c.querySelectorAll(s)]
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
const small = () => innerWidth < 700
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const NS = 'http://www.w3.org/2000/svg'

/* ---------- smooth scroll ---------- */
const lenis = new Lenis({ lerp: 0.09 })
lenis.stop()
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((t) => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)
const ease4 = (t) => 1 - Math.pow(1 - t, 4)
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')
    if (id.length < 2) return
    e.preventDefault()
    closeMenu()
    lenis.scrollTo(id === '#top' ? 0 : id, { duration: 1.8, easing: ease4 })
  })
)

/* ---------- canvases ---------- */
const hero = initHero()
const eye = initEye($('#eyeCanvas'), $('#eyeWrap'))
const brow = initBrow($('#browSvg'))
gsap.ticker.add((t) => { hero.render(t); eye.render() })

/* ---------- cursor : a small ring light ---------- */
const cur = $('#cursor')
if (fine) {
  const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' })
  const cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' })
  addEventListener('pointermove', (e) => { cx(e.clientX); cy(e.clientY) })
  addEventListener('pointerdown', () => cur.classList.add('is-down'))
  addEventListener('pointerup', () => cur.classList.remove('is-down'))
  // over the hero, the real ring light takes over
  $('#hero').addEventListener('pointerenter', () => cur.classList.add('is-hidden'))
  $('#hero').addEventListener('pointerleave', () => cur.classList.remove('is-hidden'))
  $$('a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => cur.classList.add('is-link'))
    el.addEventListener('mouseleave', () => cur.classList.remove('is-link'))
  })
  $$('[data-magnetic]').forEach((el) => {
    const x = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1,0.45)' })
    const y = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1,0.45)' })
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect()
      x((e.clientX - r.left - r.width / 2) * 0.3); y((e.clientY - r.top - r.height / 2) * 0.35)
      el.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%')
      el.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%')
    })
    el.addEventListener('mouseleave', () => { x(0); y(0) })
  })
}

/* ---------- loader : lashes set one by one on a closed lid, then the eye opens onto the site ----------
   A black sheet with an almond cut in it. Closed, the almond is a single curved line
   (the lid) and its lashes hang down; counting up sets each lash. Then the lid lifts,
   the lashes flip up, the hero shows through, and the almond grows past the screen. */
{
  const shade = $('#loaderShade'), lid = $('#loaderLid'), lashG = $('#loaderLashes')
  const N = small() ? 48 : 72
  const lashes = Array.from({ length: N }, (_, i) => {
    const p = document.createElementNS(NS, 'path')
    lashG.appendChild(p)
    return { t: 0.07 + (i / (N - 1)) * 0.88, g: 0, el: p, j: Math.sin(i * 12.9) * 0.08 }
  })
  const S = { a: 0, up: 0, low: 0, dy: 0 }
  const base = () => Math.min(innerWidth * (small() ? 0.36 : 0.24), 340)
  S.a = base(); S.up = -S.a * 0.13; S.low = -S.a * 0.13
  const q = (p0, c, p1, t) => ({ x: (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * c.x + t * t * p1.x, y: (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * c.y + t * t * p1.y })
  const draw = () => {
    const W = innerWidth, H = innerHeight, cx = W / 2, cy = H / 2 - 30 + S.dy
    const A = { x: cx - S.a, y: cy }, B = { x: cx + S.a, y: cy }
    const cu = { x: cx, y: cy - 2 * S.up }, cl = { x: cx, y: cy + 2 * S.low }
    shade.setAttribute('d', `M0 0H${W}V${H}H0Z M${A.x} ${A.y}Q${cu.x} ${cu.y} ${B.x} ${B.y}Q${cl.x} ${cl.y} ${A.x} ${A.y}Z`)
    lid.setAttribute('d', `M${A.x} ${A.y}Q${cu.x} ${cu.y} ${B.x} ${B.y}`)
    // lashes point down while the lid is closed, up once it lifts
    const flip = gsap.utils.clamp(-1, 1, S.up / (S.a * 0.16))
    for (const l of lashes) {
      if (l.g <= 0) { l.el.setAttribute('d', ''); continue }
      const p = q(A, cu, B, l.t)
      const tx = 2 * (1 - l.t) * (cu.x - A.x) + 2 * l.t * (B.x - cu.x), ty = 2 * (1 - l.t) * (cu.y - A.y) + 2 * l.t * (B.y - cu.y)
      const tl = Math.hypot(tx, ty)
      let nx = ty / tl, ny = -tx / tl // the side away from the eye
      if (ny > 0) { nx = -nx; ny = -ny }
      const lean = (l.t - 0.5) * 1.3 + l.j
      let dx = nx * Math.cos(lean) - ny * Math.sin(lean), dy = nx * Math.sin(lean) + ny * Math.cos(lean)
      dy *= flip
      const prof = Math.pow(Math.sin(Math.min(1, l.t * 1.1) * Math.PI * 0.5), 0.7) * (1 - Math.max(0, l.t - 0.86) * 2.4)
      const L = S.a * 0.2 * (0.35 + 0.65 * prof) * l.g
      const mx = p.x + dx * L * 0.55, my = p.y + dy * L * 0.55
      const side = l.t < 0.5 ? -1 : 1
      const ex = mx + (dx + side * 0.25) * L * 0.5, ey = my + (dy - 0.3 * flip) * L * 0.5
      l.el.setAttribute('d', `M${p.x.toFixed(1)} ${p.y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`)
    }
  }
  draw()
  gsap.ticker.add(draw)

  const letters = $$('.hero__title .line > span')
  gsap.set(letters, { yPercent: 110 })
  gsap.set('.reveal', { opacity: 0, y: 24 })
  gsap.set('.topbar', { yPercent: -120 })

  const count = { n: 0 }, out = $('#loaderCount')
  const order = lashes.map((_, i) => i).sort((a, b) => Math.sin(a * 7.13) - Math.sin(b * 7.13)) // not in a row: like a real set
  const tl = gsap.timeline({ onComplete: () => { gsap.ticker.remove(draw); $('#loader').remove(); lenis.start(); navAuto() } })
  tl.from('#loaderLid', { opacity: 0, duration: 0.6, ease: 'power2.out' })
    .from('.loader__count, .loader__brand', { opacity: 0, y: 16, duration: 0.6, ease: 'power2.out' }, 0)
    .to(count, {
      n: N, duration: calm ? 0.3 : 2.2, ease: 'power1.inOut',
      onUpdate: () => {
        const k = Math.round(count.n)
        out.textContent = k
        for (let i = 0; i < k; i++) { const l = lashes[order[i]]; if (!l.on) { l.on = 1; gsap.to(l, { g: 1, duration: 0.45, ease: 'back.out(2)' }) } }
      },
    }, 0.3)
    .addLabel('open', '+=0.25')
    .to('.loader__count, .loader__brand', { opacity: 0, y: -16, duration: 0.45, ease: 'power2.in' }, 'open')
    // the lid lifts : the lashes flip up and the hero shows through
    .to(S, { up: () => S.a * 0.5, low: () => S.a * 0.32, duration: 0.9, ease: 'power3.inOut' }, 'open')
    .to(hero.uniforms.uReveal, { value: 1, duration: 1.6, ease: 'power2.out' }, 'open+=0.2')
    // then the eye opens past the edges of the screen
    .to(S, { a: () => Math.max(innerWidth, innerHeight) * 1.5, up: () => innerHeight * 1.4, low: () => innerHeight * 1.3, duration: 1.25, ease: 'expo.in' }, 'open+=0.95')
    .to('#loaderLid, #loaderLashes', { opacity: 0, duration: 0.5 }, 'open+=1.6')
    .addLabel('in', 'open+=1.7')
    .to(letters, { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.09 }, 'in')
    .to('.reveal', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.1 }, 'in+=0.3')
    .to('.topbar', { yPercent: 0, duration: 1.1, ease: 'expo.out' }, 'in+=0.2')
}

/* ---------- top bar : tucks away going down, back going up ---------- */
function navAuto() {
  let hidden = false, lastY = scrollY
  const set = (h) => { if (h === hidden) return; hidden = h; gsap.to('.topbar', { yPercent: h ? -120 : 0, duration: 0.6, ease: 'power3.out' }) }
  const check = () => {
    const y = scrollY, dy = y - lastY
    $('.topbar').classList.toggle('is-over', y > innerHeight * 0.6)
    if (document.documentElement.classList.contains('menu-open')) return
    if (Math.abs(dy) > 6) { set(dy > 0 && y > innerHeight * 0.5); lastY = y }
  }
  lenis.on('scroll', check)
}

/* ---------- menu : opens like an eye ---------- */
const menu = $('#menu'), burger = $('#burger')
let menuTl
function openMenu() {
  document.documentElement.classList.add('menu-open')
  burger.setAttribute('aria-expanded', 'true'); menu.setAttribute('aria-hidden', 'false')
  lenis.stop()
  menuTl?.kill()
  menuTl = gsap.timeline()
    .set(menu, { visibility: 'visible' })
    .fromTo(menu, { clipPath: 'ellipse(80% 0% at 50% 50%)' }, { clipPath: 'ellipse(120% 80% at 50% 50%)', duration: 0.9, ease: 'expo.inOut' })
    .from($$('nav a, .pill', menu), { y: 40, opacity: 0, stagger: 0.05, duration: 0.8, ease: 'expo.out' }, 0.35)
}
function closeMenu() {
  if (!document.documentElement.classList.contains('menu-open')) return
  document.documentElement.classList.remove('menu-open')
  burger.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-hidden', 'true')
  lenis.start()
  menuTl?.kill()
  menuTl = gsap.timeline()
    .to(menu, { clipPath: 'ellipse(80% 0% at 50% 50%)', duration: 0.6, ease: 'expo.in' })
    .set(menu, { visibility: 'hidden' })
}
burger.addEventListener('click', () => (document.documentElement.classList.contains('menu-open') ? closeMenu() : openMenu()))
addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu())

/* ---------- hero : the text drifts out as the page goes up ---------- */
gsap.to('.hero__inner', { yPercent: 25, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '20% top', end: 'bottom top', scrub: true } })
gsap.to('.hero__corner, .hero__hint', { opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '40% top', scrub: true } })
if (!fine) $('#heroHint').textContent = 'Touchez l’écran'

/* ---------- marquee, speeds up with the scroll ---------- */
{
  const track = $('#stripTrack')
  track.innerHTML += track.innerHTML + track.innerHTML
  let x = 0
  gsap.ticker.add(() => {
    const third = track.scrollWidth / 3
    x -= 0.7 + Math.abs(lenis.velocity) * 0.3
    if (-x >= third) x += third
    gsap.set(track, { x })
  })
}

/* ---------- manifesto ---------- */
{
  const el = $('#manifestoText')
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w} </span>`).join('')
  gsap.to($$('.w', el), { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.6 } })
  $$('[data-count]').forEach((n) => {
    const end = +n.dataset.count, o = { v: 0 }
    ScrollTrigger.create({ trigger: n, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 2.4, ease: 'power3.out', onUpdate: () => (n.textContent = Math.round(o.v).toLocaleString('fr-FR')) }) })
  })
}

/* ---------- headings : the lines rise ---------- */
$$('h2').forEach((h) => {
  const lines = $$('.line > span', h)
  if (!lines.length) return
  gsap.from(lines, { yPercent: 110, duration: 1.4, ease: 'expo.out', stagger: 0.12, scrollTrigger: { trigger: h, start: 'top 85%' } })
})

/* ---------- le geste : the clip, frame by frame, driven by the scroll ---------- */
{
  const canvas = $('#gesteCanvas'), ctx = canvas.getContext('2d')
  const N = 96, prefix = small() ? 'm' : 'd'
  const frames = []
  let want = 0, shown = -1
  const load = (i) => {
    if (frames[i]) return
    const img = new Image()
    img.decoding = 'async'
    img.src = `/frames/${prefix}_${String(i).padStart(3, '0')}.webp`
    img.onload = () => { if (Math.abs(i - want) < 3) paint(true) }
    frames[i] = img
  }
  // start loading once the page is up, in a spread order so any position has a near frame
  const queue = []
  for (let step = 32; step >= 1; step = step >> 1) for (let i = 0; i < N; i += step) if (!queue.includes(i)) queue.push(i)
  addEventListener('load', () => queue.forEach((i, k) => setTimeout(() => load(i), k * 12)))
  const size = () => {
    const d = Math.min(devicePixelRatio, 2)
    canvas.width = canvas.clientWidth * d; canvas.height = canvas.clientHeight * d
    paint(true)
  }
  function nearest(i) {
    for (let r = 0; r < N; r++) {
      for (const j of [i - r, i + r]) if (frames[j]?.complete && frames[j].naturalWidth) return frames[j]
    }
    return null
  }
  function paint(force) {
    if (!force && want === shown) return
    const img = nearest(want)
    if (!img) return
    shown = want
    const cw = canvas.width, ch = canvas.height, iw = img.naturalWidth, ih = img.naturalHeight
    const s = Math.max(cw / iw, ch / ih)
    // on phones, keep the tweezers and the lash in frame
    const fx = small() ? 0.48 : 0.5
    ctx.drawImage(img, (cw - iw * s) * fx, (ch - ih * s) / 2, iw * s, ih * s)
  }
  size()
  addEventListener('resize', size)
  const steps = $$('#gesteSteps li'), prog = $('#gesteProg')
  let active = -1
  ScrollTrigger.create({
    trigger: '.geste', start: 'top top', end: 'bottom bottom', scrub: true,
    onEnter: () => queue.forEach(load),
    onUpdate: (st) => {
      const p = st.progress
      want = Math.min(N - 1, Math.round(p * (N - 1)))
      load(want)
      paint()
      gsap.set(prog, { scaleX: p })
      const k = Math.min(2, Math.floor(p * 3))
      if (k !== active) {
        if (steps[active]) gsap.to(steps[active], { opacity: 0, y: -20, duration: 0.4, ease: 'power2.in', overwrite: true })
        gsap.fromTo(steps[k], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out', delay: 0.15, overwrite: true })
        active = k
      }
    },
  })
  gsap.fromTo('#gesteCanvas', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.geste', start: 'top bottom', end: 'top top', scrub: true } })
}

/* ---------- essayer un regard ---------- */
{
  const why = {
    naturel: 'Une extension posée sur chaque cil naturel. Votre regard, en plus net et plus long.',
    mixte: 'Des cils simples et de petits éventails mélangés : plus de densité, un effet qui reste naturel.',
    volume: 'De fins éventails de plusieurs cils posés sur chaque cil naturel : un regard dense, doux, fourni.',
    mega: 'Des éventails encore plus fournis, pour un regard noir et intense, très habillé.',
    wispy: 'Des pointes plus longues dispersées dans un volume : l’effet texturé, « mouillé », façon Kim K.',
    rehaussement: 'Sans extension : vos propres cils sont recourbés depuis la racine et teintés.',
  }
  const buttons = $$('#styles button'), name = $('#eyeName'), whyEl = $('#styleWhy'), label = $('#styleCtaLabel')
  const select = (b, animate) => {
    buttons.forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on) })
    const key = b.dataset.style
    eye.set(key)
    const apply = () => {
      name.textContent = b.querySelector('span').textContent
      whyEl.textContent = why[key]
      label.textContent = `Réserver ce regard · ${b.querySelector('b').textContent}`
    }
    if (!animate) return apply()
    gsap.timeline()
      .to([name, whyEl], { y: -10, opacity: 0, duration: 0.2, ease: 'power2.in' })
      .add(apply)
      .to([name, whyEl], { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', stagger: 0.05 })
  }
  buttons.forEach((b) => b.addEventListener('click', () => select(b, true)))
  select($('#styles .on'), false)
  gsap.from('#styles > *', { x: 40, opacity: 0, stagger: 0.05, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#styles', start: 'top 80%' } })
}

/* ---------- sourcils ---------- */
{
  const why = {
    lift: 'Brow lift · 1h · 50 €. Les poils sont redressés et fixés vers le haut : un sourcil plus fourni et discipliné, sans aucun tracé.',
    blading: 'Microblading · 2h · 220 €. Des traits fins comme des poils, tracés un à un au stylet, dans le sens de la pousse.',
    shading: 'Microshading · 2h · 250 €. Une multitude de points, légers à la tête, plus denses vers la queue : l’effet d’un sourcil poudré.',
  }
  const chips = $$('#browChips button'), whyEl = $('#browWhy')
  const pick = (b) => {
    chips.forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on) })
    brow.draw(b.dataset.mode)
    gsap.fromTo(whyEl, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' })
    whyEl.textContent = why[b.dataset.mode]
  }
  chips.forEach((b) => b.addEventListener('click', () => pick(b)))
  whyEl.textContent = why.blading
  ScrollTrigger.create({ trigger: '#browSvg', start: 'top 75%', once: true, onEnter: () => brow.draw('blading') })
  $$('.brows__photo').forEach((f, i) => {
    gsap.fromTo(f, { clipPath: 'inset(100% 0 0 0 round 999px 999px 18px 18px)' }, { clipPath: 'inset(0% 0 0 0 round 999px 999px 18px 18px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: f, start: 'top 85%' }, delay: i * 0.1 })
    gsap.to($('img', f), { scale: 1, yPercent: -6, ease: 'none', scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: true } })
  })
}

/* ---------- tarifs ---------- */
$$('.pcol').forEach((c) =>
  gsap.from($$('h3, li', c), { y: 30, opacity: 0, stagger: 0.04, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 82%' } })
)

/* ---------- studio : the neon comes on ---------- */
{
  gsap.fromTo('.studio__img img', { scale: 1.2, yPercent: -8 }, { scale: 1, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.studio', start: 'top bottom', end: 'bottom top', scrub: true } })
  const parts = $$('#neon span')
  const flick = (el, d) => {
    const tl = gsap.timeline({ delay: d })
    const seq = [0.06, 0.05, 0.12, 0.04, 0.25, 0.05, 0.08]
    seq.forEach((t, i) => tl.call(() => el.classList.toggle('on', i % 2 === 0)).to({}, { duration: t }))
    tl.call(() => el.classList.add('on'))
    return tl
  }
  ScrollTrigger.create({ trigger: '.studio', start: 'top 45%', once: true, onEnter: () => parts.forEach((p, i) => flick(p, i * 0.5)) })
  // now and then the tube hesitates, as real ones do
  gsap.delayedCall(9, function stutter() {
    const p = parts[Math.floor(Math.random() * parts.length)]
    if (p.classList.contains('on')) flick(p, 0)
    gsap.delayedCall(6 + Math.random() * 8, stutter)
  })
  gsap.from('.studio__txt > *', { y: 50, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.studio__txt', start: 'top 80%' } })
}

/* ---------- ring : the gallery turns like a ring light ---------- */
{
  const figs = $$('#ringWheel figure'), n = figs.length, pin = $('.ring__pin')
  let R = 300, rot = 0, spin = 0
  const size = () => {
    R = Math.min(innerWidth, innerHeight) * (small() ? 0.62 : 0.4)
    figs.forEach((f) => f.style.setProperty('--w', R * (small() ? 0.36 : 0.36) + 'px'))
  }
  size()
  addEventListener('resize', size)
  let p = 0, visible = false
  ScrollTrigger.create({
    trigger: '.ring', start: 'top bottom', end: 'bottom top',
    onToggle: (s) => (visible = s.isActive),
    onUpdate: (s) => (p = s.progress),
  })
  ScrollTrigger.create({ trigger: '.ring', start: 'top top', end: 'bottom bottom', onToggle: (s) => {
    if (!s.isActive) return gsap.to(pin, { '--ringOn': 0.25, duration: 0.8, ease: 'power2.out', overwrite: true })
    // the lamp is switched on: it stutters, then holds
    gsap.timeline({ overwrite: true }).set(pin, { '--ringOn': 1 }).to({}, { duration: 0.07 }).set(pin, { '--ringOn': 0.3 }).to({}, { duration: 0.1 }).set(pin, { '--ringOn': 1 })
  } })
  gsap.set(pin, { '--ringOn': 0.25 })
  gsap.ticker.add(() => {
    if (!visible) return
    spin += (lenis.velocity * 0.0012 - spin) * 0.08
    rot += spin
    const base = p * Math.PI * 1.6 + rot
    figs.forEach((f, i) => {
      const a = base + (i / n) * Math.PI * 2
      const x = Math.cos(a) * R, y = Math.sin(a) * R
      gsap.set(f, { x, y, rotation: Math.cos(a) * 14, scale: 0.86 + 0.14 * Math.cos(a + Math.PI / 2) })
    })
  })
  gsap.from('.ring__mid > *', { y: 40, opacity: 0, stagger: 0.1, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.ring', start: 'top 40%' } })
}

/* ---------- académie ---------- */
const passX = innerWidth < 700 ? 32 : 80
gsap.from('.pass', { x: (i) => (i % 2 ? passX : -passX), opacity: 0, rotation: (i) => (i % 2 ? 2 : -2), stagger: 0.12, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '#passes', start: 'top 80%' } })
gsap.fromTo('.academy__img img', { scale: 1.2 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.academy', start: 'top bottom', end: 'bottom top', scrub: true } })

/* ---------- boutique ---------- */
gsap.fromTo('.shop__img', { clipPath: 'inset(20% 12% 20% 12% round 999px 999px 20px 20px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 20px 20px)', ease: 'none', scrollTrigger: { trigger: '.shop', start: 'top 90%', end: 'top 25%', scrub: 0.6 } })
gsap.to('.shop__img img', { scale: 1, ease: 'none', scrollTrigger: { trigger: '.shop', start: 'top bottom', end: 'bottom top', scrub: true } })
gsap.from('.shop__txt > *', { y: 40, opacity: 0, stagger: 0.08, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.shop__txt', start: 'top 80%' } })

/* ---------- avis : the five stars light up like neon ---------- */
{
  const stars = $$('.stars i')
  ScrollTrigger.create({
    trigger: '.reviews', start: 'top 65%', once: true,
    onEnter: () => stars.forEach((s, i) => gsap.timeline({ delay: 0.2 + i * 0.18 })
      .call(() => s.classList.add('on')).to({}, { duration: 0.06 }).call(() => s.classList.remove('on')).to({}, { duration: 0.08 }).call(() => s.classList.add('on'))),
  })
  gsap.from('.reviews blockquote', { y: 60, opacity: 0, stagger: 0.15, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: '.reviews__track', start: 'top 80%' } })
}
gsap.from('.contact__cols > div', { y: 40, opacity: 0, stagger: 0.1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.contact__cols', start: 'top 85%' } })

/* ---------- footer : the lid closes over the page, the name lights up ---------- */
{
  const g = $('#footerLashes')
  // lashes hanging from the edge of the lid (Q 720 120 between y=40 at both ends)
  let d = ''
  for (let i = 0; i < 110; i++) {
    const t = 0.02 + (i / 109) * 0.96
    const x = (1 - t) ** 2 * 1440 + 2 * (1 - t) * t * 720, y = (1 - t) ** 2 * 40 + 2 * (1 - t) * t * 120 + t * t * 40
    const side = x < 720 ? -1 : 1
    const L = 14 + 20 * Math.sin(t * Math.PI) + (i % 5) * 1.5
    d += `M${x.toFixed(1)} ${(y - 2).toFixed(1)}q${(side * L * 0.15).toFixed(1)} ${(L * 0.6).toFixed(1)} ${(side * L * 0.55).toFixed(1)} ${L.toFixed(1)}`
  }
  const p = document.createElementNS(NS, 'path')
  p.setAttribute('d', d)
  g.appendChild(p)

  const word = $('#footerWord')
  word.innerHTML = 'LH PURPLE'.split('').map((c) => `<span>${c}</span>`).join('')
  const fit = () => {
    word.style.fontSize = '100px'
    const w = word.scrollWidth
    word.style.fontSize = Math.min((97 * (word.clientWidth || innerWidth * 0.9)) / Math.max(1, w), innerHeight * 0.4) + 'px'
  }
  document.fonts.ready.then(fit)
  addEventListener('resize', fit)
  const ls = $$('span', word).filter((s) => s.textContent.trim())
  ScrollTrigger.create({
    trigger: '#footerSpacer', start: 'top 70%', end: 'bottom bottom', scrub: true,
    onUpdate: (s) => ls.forEach((l, i) => l.classList.toggle('on', s.progress > 0.15 + (i / ls.length) * 0.7)),
  })
  gsap.fromTo('#footerLid', { yPercent: -100 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#footerSpacer', start: 'top bottom', end: 'top 40%', scrub: true } })
}

/* ---------- the light of each section ----------
   Every section declares its tone; as the next one rises, the whole page
   blends toward it: night, lavender, pale lilac, plum, then night again. */
{
  const tones = [
    ['.hero', '#0c0710'], ['.strip', '#0c0710'], ['.manifesto', '#140a1b'], ['.geste', '#0c0710'], ['.regards', '#cdb9e9'],
    ['.brows', '#efe8f5'], ['.prices', '#f5f0f9'], ['.studio', '#1d0f27'], ['.ring', '#0c0710'], ['.academy', '#cdb9e9'],
    ['.shop', '#e7ddf1'], ['.reviews', '#1b0f24'], ['.contact', '#0c0710'],
  ].map(([s, bg]) => {
    const n = parseInt(bg.slice(1), 16), lum = ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255
    return { el: $(s), bg, fg: lum > 0.5 ? '#1b0f24' : '#efe8f5' }
  })
  const root = document.documentElement
  let last = ''
  const paint = () => {
    const vh = innerHeight
    let i = 0
    for (let k = 1; k < tones.length; k++) if (tones[k].el.getBoundingClientRect().top < vh * 0.8) i = k
    const a = tones[Math.max(0, i - 1)], b = tones[i]
    const p = i === 0 ? 1 : gsap.utils.clamp(0, 1, (vh * 0.8 - b.el.getBoundingClientRect().top) / (vh * 0.45))
    const q = gsap.utils.clamp(0, 1, (p - 0.4) / 0.2)
    const bg = gsap.utils.interpolate(a.bg, b.bg, p), fg = gsap.utils.interpolate(a.fg, b.fg, q)
    if (bg + fg === last) return
    last = bg + fg
    root.style.setProperty('--bg', bg)
    root.style.setProperty('--fg', fg)
  }
  paint()
  lenis.on('scroll', paint)
  addEventListener('resize', paint)
}

addEventListener('load', () => ScrollTrigger.refresh())
