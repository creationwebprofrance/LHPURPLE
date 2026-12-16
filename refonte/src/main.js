import './style.css'
import '@fontsource/italiana'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import '@fontsource-variable/instrument-sans'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

// the page always opens on the hero, never where the last visit stopped
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
scrollTo(0, 0)

gsap.registerPlugin(ScrollTrigger)
// dev only: lets the preview step GSAP by hand when its pane is in the background
if (import.meta.env.DEV) window.gsap = gsap
ScrollTrigger.config({ ignoreMobileResize: true })
const $ = (s, c = document) => c.querySelector(s)
const $$ = (s, c = document) => [...c.querySelectorAll(s)]
const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
const small = () => innerWidth < 820

/* ---------- smooth scroll ---------- */
const lenis = new Lenis({ lerp: 0.085 })
lenis.stop()
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((t) => lenis.raf(t * 1000))
gsap.ticker.lagSmoothing(0)
const easeOut = (t) => 1 - Math.pow(1 - t, 4)
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href')
    if (id.length < 2) return
    e.preventDefault()
    const go = () => lenis.scrollTo(id === '#top' ? 0 : id, { duration: 1.8, easing: easeOut, offset: id === '#top' ? 0 : -20 })
    if (menuOpen) closeMenu().then(go)
    else go()
  })
)

/* ---------- cursor ---------- */
const cur = $('#cursor'), curLabel = $('#cursorLabel')
if (fine) {
  const cx = gsap.quickTo(cur, 'x', { duration: 0.35, ease: 'power3' })
  const cy = gsap.quickTo(cur, 'y', { duration: 0.35, ease: 'power3' })
  addEventListener('pointermove', (e) => { cx(e.clientX); cy(e.clientY) })
  $$('a, button').forEach((el) => {
    el.addEventListener('pointerenter', () => cur.classList.add('is-link'))
    el.addEventListener('pointerleave', () => cur.classList.remove('is-link'))
  })
  $$('[data-cursor]').forEach((el) => {
    el.addEventListener('pointerenter', () => { curLabel.textContent = el.dataset.cursor; cur.classList.add('is-big') })
    el.addEventListener('pointerleave', () => cur.classList.remove('is-big'))
  })
  // magnetic buttons
  $$('[data-magnetic]').forEach((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' })
    const my = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' })
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      mx((e.clientX - r.left - r.width / 2) * 0.25)
      my((e.clientY - r.top - r.height / 2) * 0.35)
    })
    el.addEventListener('pointerleave', () => { mx(0); my(0) })
  })
}

/* ---------- nav : tucks away going down, comes back going up ---------- */
const nav = $('#nav')
function navAuto() {
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (s) => {
      if (menuOpen) return
      const hide = s.direction > 0 && s.scroll() > innerHeight * 0.5
      gsap.to(nav, { yPercent: hide ? -120 : 0, duration: 0.6, ease: 'power3.out', overwrite: true })
    },
  })
}

/* ---------- mobile menu : a curtain drops from the top ---------- */
const menu = $('#menu'), burger = $('#burger')
let menuOpen = false
function openMenu() {
  menuOpen = true
  lenis.stop()
  nav.classList.add('is-open')
  gsap.to(nav, { yPercent: 0, duration: 0.4, ease: 'power3.out', overwrite: true })
  burger.setAttribute('aria-expanded', 'true')
  menu.setAttribute('aria-hidden', 'false')
  gsap.set(menu, { visibility: 'visible' })
  gsap.fromTo(menu, { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.9, ease: 'expo.inOut' })
  gsap.fromTo('.menu a', { yPercent: 110 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: 0.06, delay: 0.35 })
}
function closeMenu() {
  menuOpen = false
  nav.classList.remove('is-open')
  burger.setAttribute('aria-expanded', 'false')
  menu.setAttribute('aria-hidden', 'true')
  lenis.start()
  return gsap.to(menu, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.7, ease: 'expo.inOut', onComplete: () => gsap.set(menu, { visibility: 'hidden' }) }).then()
}
burger.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()))

/* ---------- loader : the count rises, then the curtain lifts onto the film ---------- */
const video = $('#heroVideo')
{
  const count = $('#loaderCount'), bar = $('#loaderBar')
  const poster = new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = '/media/hero_poster.jpg' })
  const ready = Promise.all([document.fonts.ready, poster, new Promise((r) => setTimeout(r, 1700))])
  const n = { v: 0 }
  gsap.set('.hero__title .line > span', { yPercent: 115 })
  gsap.set('.hero .reveal', { y: 24, opacity: 0 })
  gsap.set('.hero .float', { opacity: 0, y: 90 })
  gsap.to('.loader__logo', { opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.15 })
  const climb = gsap.to(n, { v: 92, duration: 1.7, ease: 'power2.inOut', onUpdate: () => { count.textContent = Math.round(n.v); gsap.set(bar, { scaleX: n.v / 100 }) } })
  ready.then(() => {
    climb.kill()
    gsap.to(n, {
      v: 100, duration: 0.45, ease: 'power2.out',
      onUpdate: () => { count.textContent = Math.round(n.v); gsap.set(bar, { scaleX: n.v / 100 }) },
      onComplete: lift,
    })
  })
  function lift() {
    video.play().catch(() => {})
    const tl = gsap.timeline({ defaults: { ease: 'expo.inOut' } })
    tl.to('.loader__logo, .loader__top, .loader__foot', { opacity: 0, y: -30, duration: 0.6, ease: 'power2.in', stagger: 0.04 })
      .to('#loader', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.3 }, 0.35)
      .fromTo('.hero__media', { scale: 1.25 }, { scale: 1, duration: 2.2, ease: 'expo.out' }, 0.5)
      .to('.hero__title .line > span', { yPercent: 0, duration: 1.4, ease: 'expo.out', stagger: 0.1 }, 1.05)
      .to('.hero .float', { opacity: 1, y: 0, duration: 1.8, ease: 'expo.out', stagger: 0.12 }, 1.0)
      .to('.hero .reveal', { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.08 }, 1.3)
      .add(() => { $('#loader').remove(); lenis.start(); navAuto() }, 1.7)
    gsap.from(nav, { yPercent: -120, duration: 1.2, ease: 'expo.out', delay: 1.2 })
  }
}
// the film only plays while it can be seen
new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause())).observe($('#hero'))

/* ---------- hero : the tools follow the pointer, everything drifts out on scroll ---------- */
{
  const floats = $$('.hero .float')
  if (fine) {
    const movers = floats.map((f) => ({ d: +f.dataset.depth, x: gsap.quickTo(f, 'x', { duration: 1.4, ease: 'power3' }), y: gsap.quickTo(f, 'y', { duration: 1.4, ease: 'power3' }) }))
    $('#hero').addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5
      movers.forEach((m) => { m.x(nx * 60 * m.d); m.y(ny * 40 * m.d) })
    })
  }
  const st = { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
  gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: st })
  gsap.to('.hero__inner', { yPercent: -14, opacity: 0.2, ease: 'none', scrollTrigger: st })
  floats.forEach((f) => gsap.to(f, { yPercent: -60 * +f.dataset.depth, rotate: '+=12', ease: 'none', scrollTrigger: st }))
}

/* ---------- satin seams : the ribbon crosses the border between two sections ---------- */
$$('.seam img').forEach((img) => {
  const s = +img.dataset.speed, d = +img.dataset.drift
  // the wrapper moves, so the image keeps its own CSS offset, tilt and flip
  gsap.fromTo(img.parentElement, { y: 180 * s, x: -d }, { y: -180 * s, x: d, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
})

/* ---------- headings : the lines rise, text fades up ---------- */
$$('h2').forEach((h) => {
  const spans = $$('.line > span', h)
  if (!spans.length) return
  gsap.from(spans, { yPercent: 115, duration: 1.3, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: h, start: 'top 86%' } })
})
$$('.reveal').forEach((el) => {
  if (el.closest('.hero')) return
  gsap.from(el, { y: 28, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
})

/* ---------- manifesto : the words light up as you read, the figures count ---------- */
{
  const p = $('#manifestoText')
  p.innerHTML = p.textContent.split(' ').map((w) => `<span class="w">${w} </span>`).join('')
  gsap.to($$('.w', p), { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 45%', scrub: true } })
  $$('.stat b').forEach((b) => {
    const to = +b.dataset.count, dec = +(b.dataset.dec || 0), suf = b.dataset.suffix || ''
    const o = { v: 0 }
    gsap.to(o, {
      v: to, duration: 2.2, ease: 'power3.out',
      onUpdate: () => { b.textContent = o.v.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf },
      scrollTrigger: { trigger: b, start: 'top 88%' },
    })
  })
  gsap.from('.stat', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.stats', start: 'top 88%' } })
}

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
  // load in a spread order, so any scroll position has a frame close by
  const queue = []
  for (let step = 32; step >= 1; step >>= 1) for (let i = 0; i < N; i += step) if (!queue.includes(i)) queue.push(i)
  addEventListener('load', () => queue.forEach((i, k) => setTimeout(() => load(i), 400 + k * 14)))
  const size = () => {
    const d = Math.min(devicePixelRatio, 2)
    canvas.width = canvas.clientWidth * d
    canvas.height = canvas.clientHeight * d
    paint(true)
  }
  function nearest(i) {
    for (let r = 0; r < N; r++) for (const j of [i - r, i + r]) if (frames[j]?.complete && frames[j].naturalWidth) return frames[j]
    return null
  }
  function paint(force) {
    if (!force && want === shown) return
    const img = nearest(want)
    if (!img) return
    shown = want
    const cw = canvas.width, ch = canvas.height, iw = img.naturalWidth, ih = img.naturalHeight
    const s = Math.max(cw / iw, ch / ih)
    ctx.drawImage(img, (cw - iw * s) * (small() ? 0.46 : 0.5), (ch - ih * s) / 2, iw * s, ih * s)
  }
  load(0)
  size()
  addEventListener('resize', size)
  const caps = $$('#gesteCaps .cap'), prog = $('#gesteProg')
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
      const k = Math.min(caps.length - 1, Math.floor(p * caps.length))
      if (k !== active) {
        if (caps[active]) gsap.to(caps[active], { opacity: 0, y: -30, duration: 0.45, ease: 'power2.in', overwrite: true })
        gsap.fromTo(caps[k], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', delay: 0.2, overwrite: true })
        active = k
      }
    },
  })
  gsap.fromTo(canvas, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.geste', start: 'top bottom', end: 'top top', scrub: true } })
}

/* ---------- la carte : the real prices, a picture follows the pointer ---------- */
{
  const M = '/media/'
  const CARTE = {
    cils: [
      ['Extensions naturelles', '', '1h30', 55, 'naturel'],
      ['Pose mixte', '', '1h30', 75, 'hero_eye'],
      ['Volume russe', '', '1h30', 90, 'geste'],
      ['Mega volume russe', '', '2h', 100, 'wispy'],
      ['Wispy / Kim K', '', '2h', 110, 'wispy'],
      ['Rehaussement de cils', '', '1h', 55, 'naturel'],
      ['Remplissage', 'Cil à cil ou mixte, moins de 3 semaines', '1h – 1h30', 50, 'hero_eye'],
      ['Dépose', '', '30 min', 10, 'geste'],
    ],
    sourcils: [
      ['Brow lift', '', '1h', 50, 'browlift'],
      ['Épilation pince + teinture', '', '30 min', 25, 'browlift'],
      ['Teinture sourcils', '', '30 min', 15, 'browlift'],
      ['Épilation à la pince', '', '30 min', 10, 'browlift'],
    ],
    semi: [
      ['Microblading', '', '2h', 220, 'microblading'],
      ['Microshading', '', '2h', 250, 'microblading'],
      ['Eye-liner', '', '2h', 170, 'hero_eye'],
      ['Ras de cils', '', '1h30', 150, 'hero_eye'],
      ['Cover ancien tracé', '', '2h30', 300, 'microblading'],
    ],
  }
  const list = $('#list'), tabs = $$('#tabs button'), ink = $('#tabsInk')
  const render = (cat) => {
    list.innerHTML = CARTE[cat].map(([name, note, dur, price, img], i) =>
      `<li data-img="${M}${img}.jpg"><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${name}${note ? `<small>${note}</small>` : ''}</h3><span class="d">${dur}</span><b>${price} €</b></li>`).join('')
    bindRows()
  }
  const moveInk = (b, now) => gsap.to(ink, { x: b.offsetLeft, width: b.offsetWidth, duration: now ? 0 : 0.8, ease: 'expo.inOut' })
  let busy = false
  tabs.forEach((b) => b.addEventListener('click', () => {
    if (b.classList.contains('on') || busy) return
    busy = true
    tabs.forEach((t) => { t.classList.toggle('on', t === b); t.setAttribute('aria-selected', t === b) })
    moveInk(b)
    gsap.to($$('li', list), {
      y: -16, opacity: 0, duration: 0.35, ease: 'power2.in', stagger: 0.025,
      onComplete: () => {
        render(b.dataset.cat)
        gsap.from($$('li', list), { y: 34, opacity: 0, duration: 0.9, ease: 'expo.out', stagger: 0.05, onComplete: () => { busy = false } })
      },
    })
  }))
  render('cils')
  // keep the page from jumping when a shorter category is shown
  const hold = () => { list.style.minHeight = ''; if (!small()) list.style.minHeight = list.offsetHeight + 'px' }
  document.fonts.ready.then(() => { hold(); moveInk(tabs[0], true) })
  addEventListener('resize', () => moveInk($('#tabs .on'), true))
  ScrollTrigger.create({ trigger: list, start: 'top 85%', once: true, onEnter: () => gsap.from($$('li', list), { y: 34, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.05 }) })

  // preview : two images take turns, each one wipes in from the bottom
  const prev = $('#preview'), imgs = $$('img', prev)
  let turn = 0, current = ''
  const px = gsap.quickTo(prev, 'x', { duration: 0.7, ease: 'power3' })
  const py = gsap.quickTo(prev, 'y', { duration: 0.7, ease: 'power3' })
  const pr = gsap.quickTo(prev, 'rotation', { duration: 0.9, ease: 'power3' })
  let lastX = 0
  function bindRows() {
    if (!fine) return
    $$('li', list).forEach((li) => li.addEventListener('pointerenter', () => {
      if (li.dataset.img === current) return
      current = li.dataset.img
      turn ^= 1
      const img = imgs[turn]
      img.src = current
      gsap.set(img, { zIndex: 2 }); gsap.set(imgs[turn ^ 1], { zIndex: 1 })
      gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.2 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 0.8, ease: 'expo.out' })
    }))
  }
  if (fine) {
    list.addEventListener('pointerenter', () => { gsap.to(prev, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' }); cur.classList.add('is-off') })
    list.addEventListener('pointerleave', () => { gsap.to(prev, { opacity: 0, scale: 0.9, duration: 0.4 }); cur.classList.remove('is-off'); current = '' })
    list.addEventListener('pointermove', (e) => {
      px(e.clientX - prev.offsetWidth * 0.5)
      py(e.clientY - prev.offsetHeight * 0.55)
      pr(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6))
      lastX = e.clientX
    })
  }
  gsap.to('.float--goupillon', { yPercent: -120, rotate: 46, ease: 'none', scrollTrigger: { trigger: '.carte', start: 'top bottom', end: 'bottom top', scrub: true } })
}

/* ---------- le détail : the tools float at their own depth, a tap makes them jump ---------- */
{
  $$('.tool').forEach((t) => {
    const s = +t.dataset.speed
    gsap.fromTo(t, { y: 220 * s }, { y: -220 * s, ease: 'none', scrollTrigger: { trigger: '.detail', start: 'top bottom', end: 'bottom top', scrub: true } })
    const img = $('img', t)
    if (!img.dataset.cursor) return
    img.addEventListener('click', () => {
      if (gsap.isTweening(img)) return
      gsap.timeline()
        .to(img, { y: -140, rotation: '+=' + (Math.random() > 0.5 ? 200 : -200), duration: 0.5, ease: 'power2.out' })
        .to(img, { y: 0, duration: 0.8, ease: 'bounce.out' })
        .set(img, { rotation: 0 })
    })
  })
  gsap.fromTo('.detail__glow', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: '.detail', start: 'top bottom', end: 'center center', scrub: true } })
}

/* ---------- studio : the picture drifts inside its frame ---------- */
gsap.fromTo('.studio__img img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.studio', start: 'top bottom', end: 'bottom top', scrub: true } })
gsap.fromTo('.studio__img', { clipPath: 'inset(12% 8% 12% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.studio', start: 'top bottom', end: 'top 25%', scrub: true } })

/* ---------- galerie : the strip slides sideways as the page goes down ---------- */
{
  const track = $('#galleryTrack')
  gsap.to(track, {
    x: () => -(track.scrollWidth - innerWidth + parseFloat(getComputedStyle(track).paddingLeft)),
    ease: 'none',
    scrollTrigger: { trigger: '.gallery', start: 'top bottom', end: 'bottom top', scrub: true, invalidateOnRefresh: true },
  })
}

/* ---------- académie ---------- */
gsap.fromTo('.academy__img', { clipPath: 'inset(16% 12% 16% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.academy__img', start: 'top bottom', end: 'top 30%', scrub: true } })
gsap.fromTo('.academy__img img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.academy__img', start: 'top bottom', end: 'bottom top', scrub: true } })
gsap.from('.sessions li', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: '.sessions', start: 'top 85%' } })

/* ---------- avis : one at a time, word by word ---------- */
{
  const quotes = $$('.quote'), dots = $$('#quotesNav button')
  quotes.forEach((q) => { const b = $('blockquote', q); b.innerHTML = b.textContent.split(' ').map((w) => `<span class="w">${w} </span>`).join('') })
  let at = 0, timer
  const show = (i) => {
    if (i === at) return
    const from = quotes[at], to = quotes[i]
    gsap.to($$('.w, figcaption', from), { y: -20, opacity: 0, duration: 0.4, stagger: 0.008, ease: 'power2.in', onComplete: () => from.classList.remove('on') })
    to.classList.add('on')
    gsap.fromTo($$('.w, figcaption', to), { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.018, ease: 'expo.out', delay: 0.4 })
    dots.forEach((d, k) => d.classList.toggle('on', k === i))
    at = i
  }
  const loop = () => { clearInterval(timer); timer = setInterval(() => show((at + 1) % quotes.length), 7000) }
  dots.forEach((d, k) => d.addEventListener('click', () => { show(k); loop() }))
  ScrollTrigger.create({ trigger: '.reviews', start: 'top 70%', end: 'bottom 20%', onToggle: (s) => (s.isActive ? loop() : clearInterval(timer)) })
  gsap.from($$('.w, figcaption', quotes[0]), { y: 30, opacity: 0, duration: 1, stagger: 0.018, ease: 'expo.out', scrollTrigger: { trigger: '.quotes', start: 'top 80%' } })
}

/* ---------- footer : revealed under the page, the name rises letter by letter ---------- */
{
  const footer = $('#footer'), word = $('#footerWord')
  word.innerHTML = 'LH PURPLE'.split('').map((c) => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('')
  const fit = () => {
    word.style.fontSize = '100px'
    const w = [...word.children].reduce((a, s) => a + s.offsetWidth, 0)
    word.style.fontSize = Math.min((100 * word.clientWidth) / Math.max(1, w) * 0.98, innerHeight * 0.42) + 'px'
  }
  document.fonts.ready.then(fit)
  addEventListener('resize', fit)
  ScrollTrigger.create({ trigger: '#footerSpacer', start: 'top bottom', onToggle: (s) => footer.classList.toggle('is-on', s.isActive) })
  gsap.from($$('span', word), { yPercent: 100, ease: 'none', stagger: 0.06, scrollTrigger: { trigger: '#footerSpacer', start: 'top 60%', end: 'bottom bottom', scrub: true } })
  gsap.from('.footer__cols > *', { y: 50, opacity: 0, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: '#footerSpacer', start: 'top bottom', end: 'top 30%', scrub: true } })
}

/* ---------- the page colour : it glides from one section's tone to the next ---------- */
{
  const tones = [
    ['.hero', '#0b0a0c'], ['.manifesto', '#0b0a0c'], ['.geste', '#0b0a0c'], ['.carte', '#f2eef4'], ['.detail', '#0b0a0c'],
    ['.studio', '#151317'], ['.gallery', '#151317'], ['.academy', '#ece6f1'], ['.reviews', '#0b0a0c'], ['.book', '#0b0a0c'],
  ].map(([s, bg]) => {
    const n = parseInt(bg.slice(1), 16), lum = ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255
    return { el: $(s), bg, lum, fg: lum > 0.5 ? '#0b0a0c' : '#f2eef4' }
  })
  const MID = '#4a3566'
  const root = document.documentElement
  let last = ''
  const paint = () => {
    const vh = innerHeight
    let i = 0
    for (let k = 1; k < tones.length; k++) if (tones[k].el.getBoundingClientRect().top < vh * 0.75) i = k
    const a = tones[Math.max(0, i - 1)], b = tones[i]
    const p = i === 0 ? 1 : gsap.utils.clamp(0, 1, (vh * 0.75 - b.el.getBoundingClientRect().top) / (vh * 0.5))
    const k = p * p * (3 - 2 * p)
    // from dark to light (or back) the colour passes through a plum, never through grey
    const far = Math.abs(a.lum - b.lum) > 0.5
    const bg = !far ? gsap.utils.interpolate(a.bg, b.bg, k) : k < 0.5 ? gsap.utils.interpolate(a.bg, MID, k * 2) : gsap.utils.interpolate(MID, b.bg, (k - 0.5) * 2)
    // the text follows the actual brightness of the background, so it always reads
    const [r, g, b2] = gsap.utils.splitColor(bg)
    const lumBg = (r * 0.3 + g * 0.59 + b2 * 0.11) / 255
    const fg = gsap.utils.interpolate('#f2eef4', '#0b0a0c', gsap.utils.clamp(0, 1, (lumBg - 0.4) / 0.2))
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
