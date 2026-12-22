"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function Accueil({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const root = ref.current!;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    let dispose = mount(root, preference.matches);
    const change = () => {
      dispose();
      dispose = mount(root, preference.matches);
    };
    preference.addEventListener("change", change);
    return () => {
      preference.removeEventListener("change", change);
      dispose();
    };
  }, []);
  return <div ref={ref} className="refonte">{children}</div>;
}

let visited = false;
const sessionKey = "lhpurple.accueil";

function mount(root: HTMLElement, reduced: boolean) {
  const $ = <T extends HTMLElement = HTMLElement>(s: string, c = root) => c.querySelector<T>(s)!;
  const $$ = (s: string, c = root) => [...c.querySelectorAll<HTMLElement>(s)];
  const small = () => innerWidth <= 820;
  const controller = new AbortController();
  const { signal } = controller;
  const cleanup: (() => void)[] = [];
  const nav = $("#nav"), thread = $("#navThread");
  const menu = $("#menu"), burger = $("#burger"), links = $$("a", menu);
  const loader = $("#loader"), video = $<HTMLVideoElement>("#heroVideo");
  const html = document.documentElement;
  const overflow = html.style.overflow;
  const restoration = history.scrollRestoration;
  let menuOpen = false;
  let opening = !reduced && !location.hash && !visited;
  try { opening &&= !sessionStorage.getItem(sessionKey); } catch {}
  // Le premier montage de vérification est déjà annulé au prochain microtask.
  queueMicrotask(() => {
    if (signal.aborted) return;
    visited = true;
    try { sessionStorage.setItem(sessionKey, "1"); } catch {}
  });

  if (!reduced) gsap.registerPlugin(ScrollTrigger);
  const lenis = reduced ? null : new Lenis({ lerp: 0.085 });
  const tick = (time: number) => lenis?.raf(time * 1000);
  if (lenis) {
    root.classList.add("motion");
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(tick);
  }
  function lock() {
    html.style.overflow = opening || menuOpen ? "hidden" : overflow;
    if (opening || menuOpen) lenis?.stop();
    else lenis?.start();
    $("main").inert = $("#footer").inert = opening || menuOpen;
    nav.inert = opening;
    $(".nav__logo").inert = $(".nav__cta").inert = menuOpen;
  }
  function finish() {
    loader.hidden = true;
    opening = false;
    history.scrollRestoration = restoration;
    lock();
  }

  const curtain = reduced ? null : gsap.context(() => {}, root);
  function toggle(open: boolean) {
    menuOpen = open;
    lock();
    nav.classList.toggle("is-open", open);
    nav.classList.remove("away");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    if (!open) burger.focus({ preventScroll: true });
    menu.inert = !open;
    menu.setAttribute("aria-hidden", String(!open));
    curtain?.revert();
    menu.style.visibility = "visible";
    if (!curtain) {
      menu.style.clipPath = open ? "inset(0)" : "";
      if (!open) menu.style.visibility = "hidden";
    } else {
      curtain.add(() => {
        const closed = "inset(0% 0% 100% 0%)", full = "inset(0% 0% 0% 0%)";
        gsap.fromTo(menu, { clipPath: open ? closed : full }, {
          clipPath: open ? full : closed, duration: open ? 0.9 : 0.7, ease: "expo.inOut",
          onComplete: () => { if (!open) menu.style.visibility = "hidden"; },
        });
        if (open) gsap.from(links, { yPercent: 110, duration: 1, ease: "expo.out", stagger: 0.06, delay: 0.35 });
      });
    }
    if (open) links[0].focus({ preventScroll: true });
  }
  burger.addEventListener("click", () => toggle(!menuOpen), { signal });
  window.addEventListener("resize", () => { if (menuOpen && !small()) toggle(false); }, { signal });
  document.addEventListener("keydown", event => {
    if (!menuOpen) return;
    if (event.key === "Escape") toggle(false);
    if (event.key !== "Tab") return;
    const items = [burger, ...links];
    const index = items.findIndex(el => el === document.activeElement);
    event.preventDefault();
    items[(index + (event.shiftKey ? -1 : 1) + items.length) % items.length].focus();
  }, { signal });

  function anchor(hash: string, smooth = false) {
    const target = document.getElementById(hash.slice(1));
    if (!target || !root.contains(target)) return;
    if (opening) finish();
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(hash === "#top" ? 0 : target, {
        immediate: !smooth, duration: 1.8, easing: (t: number) => 1 - (1 - t) ** 4,
        offset: hash === "#top" ? 0 : -20,
      });
    } else target.scrollIntoView();
  }
  $$("a").forEach(link => link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (menuOpen) toggle(false);
    const href = link.getAttribute("href")!;
    if (!href.startsWith("#")) return;
    event.preventDefault();
    if (location.hash !== href) history.pushState(null, "", href);
    anchor(href, true);
  }, { signal }));
  window.addEventListener("hashchange", () => anchor(location.hash), { signal });

  const context = gsap.context(() => {
    if (!lenis) return;
    let lastY = window.scrollY;
    function navAuto() {
      const y = window.scrollY;
      thread.style.transform = "scaleX(" + y / Math.max(1, html.scrollHeight - innerHeight) + ")";
      nav.classList.toggle("is-solid", y > innerHeight * 0.6);
      if (y !== lastY && !menuOpen) nav.classList.toggle("away", y > lastY && y > innerHeight * 0.5);
      lastY = y;
    }
    navAuto();
    lenis.on("scroll", navAuto);

    const player = new IntersectionObserver(([entry]) => {
      if (signal.aborted) return;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    player.observe($("#hero"));
    cleanup.push(() => { player.disconnect(); video.pause(); });

    if (opening) {
      history.scrollRestoration = "manual";
      loader.hidden = false;
      lock();
      lenis.scrollTo(0, { immediate: true, force: true });
      const line = $("#loaderLine");
      // Durée indépendante du réseau, même si les polices ou l’affiche échouent.
      const tl = gsap.timeline({ defaults: { ease: "expo.inOut" } });
      tl.fromTo("#loaderBrand", { opacity: 0, letterSpacing: "0.75em" }, { opacity: 1, letterSpacing: "0.34em", duration: 2, ease: "expo.out" }, 0)
        .fromTo("#loaderCap", { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 1.2, ease: "power3.out" }, 0.5)
        .to(line, { scaleX: 0.82, duration: 1.6, ease: "power2.inOut" }, 0)
        .to(line, { scaleX: 1, duration: 0.45, ease: "power2.out" })
        .addLabel("open")
        .to("#loaderBrand, #loaderCap", { opacity: 0, y: (i: number) => i ? 14 : -14, duration: 0.5, ease: "power2.in" })
        .to(line, { scaleX: () => innerWidth / line.offsetWidth, duration: 0.9 }, "open+=0.2")
        .to(".loader__lid--top", { yPercent: -100, duration: 1.4 }, "open+=0.95")
        .to(".loader__lid--bot", { yPercent: 100, duration: 1.4 }, "open+=0.95")
        .to(line, { opacity: 0, duration: 0.5 }, "open+=1.05")
        .from(".hero__media", { scale: 1.12, duration: 2.4, ease: "expo.out" }, "open+=0.95")
        .from(".hero__title .line > span", { yPercent: 115, duration: 1.4, ease: "expo.out", stagger: 0.1 }, "open+=1.5")
        .from(".hero .reveal", { y: 24, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.08 }, "open+=1.75")
        .from(nav, { yPercent: -120, duration: 1.2, ease: "expo.out", clearProps: "transform" }, "open+=1.7")
        .call(finish, [], "open+=2.2");
      const timeout = window.setTimeout(() => {
        if (opening) { tl.progress(1); finish(); }
      }, 6000);
      cleanup.push(() => clearTimeout(timeout));
    }

    /* ---------- hero : the film and the title drift apart on scroll ---------- */
    {
      const st = { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero__media', { yPercent: 18, ease: 'none', scrollTrigger: st })
      gsap.to('.hero__inner', { yPercent: -14, opacity: 0.2, ease: 'none', scrollTrigger: st })
    }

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

      gsap.to($$('.w', p), { opacity: 1, stagger: 0.08, ease: 'none', scrollTrigger: { trigger: p, start: 'top 78%', end: 'bottom 45%', scrub: true } })
      $$('.stat b').forEach((b) => {
        const to = Number(b.dataset.count), dec = +(b.dataset.dec || 0), suf = b.dataset.suffix || ''
        const o = { v: 0 }
        const value = b.firstChild!
        const original = value.nodeValue
        cleanup.push(() => { value.nodeValue = original })
        gsap.to(o, {
          v: to, duration: 2.2, ease: 'power3.out',
          onUpdate: () => { value.nodeValue = o.v.toLocaleString('fr-FR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf },
          scrollTrigger: { trigger: b, start: 'top 88%' },
        })
      })
      gsap.from('.stat', { y: 40, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1, scrollTrigger: { trigger: '.stats', start: 'top 88%' } })
    }

    /* ---------- le geste : the clip, frame by frame, driven by the scroll ---------- */
    {
      const canvas = $<HTMLCanvasElement>('#gesteCanvas'), ctx = canvas.getContext('2d')
      const N = 96, prefix = small() ? 'm' : 'd'
      const frames: HTMLImageElement[] = []
      let near = false
      let want = 0, shown = -1
      const load = (i: number) => {
        if (!near || frames[i]) return
        const img = new Image()
        img.decoding = 'async'
        img.src = `/frames/${prefix}_${String(i).padStart(3, '0')}.webp`
        img.onload = () => { if (!signal.aborted && (shown < 0 || Math.abs(i - want) < 3)) paint(true) }
        frames[i] = img
      }
      // load in a spread order, so any scroll position has a frame close by
      const queue: number[] = []
      for (let step = 32; step >= 1; step >>= 1) for (let i = 0; i < N; i += step) if (!queue.includes(i)) queue.push(i)
      const timers: number[] = []
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting || signal.aborted) return
        observer.disconnect()
        near = true
        load(want)
        queue.forEach((i, k) => timers.push(window.setTimeout(() => load(i), k * 14)))
      }, { rootMargin: innerHeight + "px 0px" })
      observer.observe($('#geste'))
      cleanup.push(() => {
        observer.disconnect()
        timers.forEach(id => clearTimeout(id))
        frames.forEach(img => { img.onload = null })
      })
      const size = () => {
        const d = Math.min(devicePixelRatio, 2)
        canvas.width = canvas.clientWidth * d
        canvas.height = canvas.clientHeight * d
        paint(true)
      }
      function nearest(i: number) {
        for (let r = 0; r < N; r++) for (const j of [i - r, i + r]) if (frames[j]?.complete && frames[j].naturalWidth) return frames[j]
        return null
      }
      function paint(force = false) {
        if (!force && want === shown) return
        const img = nearest(want)
        if (!img) return
        shown = want
        const cw = canvas.width, ch = canvas.height, iw = img.naturalWidth, ih = img.naturalHeight
        const s = Math.max(cw / iw, ch / ih)
        ctx?.drawImage(img, (cw - iw * s) * (small() ? 0.46 : 0.5), (ch - ih * s) / 2, iw * s, ih * s)
      }
      size()
      window.addEventListener('resize', size, { signal })
      const caps = $$('#gesteCaps .cap'), prog = $('#gesteProg')
      const transitions = caps.map(cap => gsap.timeline({ paused: true })
        .fromTo(cap, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, ease: 'expo.out' }, 0.2)
        .addPause()
        .to(cap, { opacity: 0, y: -30, duration: 0.45, ease: 'power2.in' }))
      let active = -1
      function update(st: ScrollTrigger) {
        const p = st.progress
        want = Math.round(p * (N - 1))
        load(want)
        paint()
        prog.style.transform = 'scaleX(' + p + ')'
        const k = Math.min(caps.length - 1, Math.floor(p * caps.length))
        if (k !== active) {
          if (active >= 0) transitions[active].seek(1.2).play()
          transitions[k].restart()
          active = k
        }
      }
      const sequence = ScrollTrigger.create({
        trigger: '#geste', start: 'top top', end: 'bottom bottom', onUpdate: update,
      })
      update(sequence)
      gsap.fromTo(canvas, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.geste', start: 'top bottom', end: 'top top', scrub: true } })
    }

    /* ---------- le matériel : a still life that stays put, captioned like a plate ---------- */
    {
      gsap.fromTo('.still__set', { scale: 1.08, yPercent: 4 }, { scale: 1, yPercent: -4, ease: 'none', scrollTrigger: { trigger: '#still', start: 'top bottom', end: 'bottom top', scrub: true } })
      // each caption: the leader line is drawn first, then the name appears at its end
      const notes = $$('.note')
      gsap.set(notes.map((n) => $('i', n)), { scaleX: 0 })
      gsap.set(notes.map((n) => $('b', n)), { opacity: 0, y: 10 })
      const tl = gsap.timeline({ scrollTrigger: { trigger: '#still', start: 'top 62%' } })
      notes.forEach((n, k) => {
        tl.to($('i', n), { scaleX: 1, duration: 0.9, ease: 'expo.inOut' }, k * 0.22)
          .to($('b', n), { opacity: 1, y: 0, duration: 0.8, ease: 'expo.out' }, k * 0.22 + 0.55)
      })
    }

    /* ---------- studio : the picture drifts inside its frame ---------- */
    gsap.fromTo('.studio__img img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.studio', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.fromTo('.studio__img', { clipPath: 'inset(12% 8% 12% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.studio', start: 'top bottom', end: 'top 25%', scrub: true } })

    /* ---------- triptych : each picture opens from a horizontal line, like a look ---------- */
    $$('.panel').forEach((p, k) => {
      const st = { trigger: p, start: `top ${92 - k * 4}%`, end: `top ${42 - k * 4}%`, scrub: true }
      gsap.fromTo($('.panel__img', p), { clipPath: 'inset(50% 0% 50% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut', scrollTrigger: st })
      gsap.fromTo($('img', p), { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { ...st, end: 'bottom top' } })
      gsap.from($('figcaption', p), { y: 20, opacity: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: p, start: 'top 55%' } })
    })

    /* ---------- académie ---------- */
    gsap.fromTo('.academy__img', { clipPath: 'inset(16% 12% 16% 12%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.academy__img', start: 'top bottom', end: 'top 30%', scrub: true } })
    gsap.fromTo('.academy__img img', { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.academy__img', start: 'top bottom', end: 'bottom top', scrub: true } })
    gsap.from('.sessions li', { y: 30, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.09, scrollTrigger: { trigger: '.sessions', start: 'top 85%' } })

    /* Avis */
    {
      const quotes = $$('.quote'), dots = $$('#quotesNav button')
      const transition = gsap.context(() => {}, root)
      let at = 0, timer: number | undefined
      function show(i: number) {
        if (at === i) return
        transition.revert()
        const from = quotes[at], to = quotes[i]
        to.classList.add('on')
        transition.add(() => {
          gsap.to($$('.w, figcaption', from), {
            y: -20, opacity: 0, duration: 0.4, stagger: 0.008, ease: 'power2.in',
            onComplete: () => from.classList.remove('on'),
          })
          gsap.fromTo($$('.w, figcaption', to), { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9, stagger: 0.018, ease: 'expo.out', delay: 0.4 })
        })
        dots.forEach((d, k) => d.classList.toggle('on', k === i))
        at = i
      }
      function loop() {
        clearInterval(timer)
        timer = window.setInterval(() => show((at + 1) % quotes.length), 7000)
      }
      dots.forEach((d, k) => d.addEventListener('click', () => { show(k); loop() }, { signal }))
      ScrollTrigger.create({ trigger: '.reviews', start: 'top 70%', end: 'bottom 20%',
        onToggle: (s: ScrollTrigger) => s.isActive ? loop() : clearInterval(timer) })
      gsap.from($$('.w, figcaption', quotes[0]), { y: 30, opacity: 0, duration: 1, stagger: 0.018, ease: 'expo.out', scrollTrigger: { trigger: '.quotes', start: 'top 80%' } })
      cleanup.push(() => {
        clearInterval(timer)
        transition.revert()
        for (const group of [quotes, dots]) group.forEach((el, i) => el.classList.toggle('on', i === 0))
      })
    }

    /* ---------- footer : the liner stroke of the opening comes back, drawn out from the logo ---------- */
    {
      const st = { trigger: '#footer', start: 'top 85%' }
      gsap.from('.footer__mark i', { scaleX: 0, duration: 1.6, ease: 'expo.inOut', scrollTrigger: st })
      gsap.from('.footer__mark img', { opacity: 0, y: 16, duration: 1.2, ease: 'expo.out', delay: 0.3, scrollTrigger: st })
      gsap.from('.footer__cols > *', { y: 26, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: 0.07, delay: 0.4, scrollTrigger: st })
    }

    /* ---------- the page colour : it glides from one section's tone to the next ---------- */
    {
      const tones = [
        ['.hero', '#0b0a0c'], ['.manifesto', '#0b0a0c'], ['.geste', '#0b0a0c'], ['.carte', '#f2eef4'], ['.detail', '#0b0a0c'],
        ['.studio', '#151317'], ['.triptych', '#151317'], ['.academy', '#ece6f1'], ['.reviews', '#0b0a0c'], ['.book', '#0b0a0c'],
      ].map(([s, bg]) => {
        const n = parseInt(bg.slice(1), 16), lum = ((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11) / 255
        return { el: $(s), bg, lum }
      })
      const MID = '#4a3566'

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
        // the nav takes the tone of the section that is under it right now
        let under = tones[0]
        for (const t of tones) if (t.el.getBoundingClientRect().top <= 40) under = t
        nav.classList.toggle('is-light', under.lum > 0.5)
        if (bg + fg === last) return
        last = bg + fg
        root.style.setProperty('--bg', bg)
        root.style.setProperty('--fg', fg)
      }
      paint()
      lenis.on('scroll', paint)
      window.addEventListener('resize', paint, { signal })
      ScrollTrigger.addEventListener('refresh', paint)
      cleanup.push(() => ScrollTrigger.removeEventListener('refresh', paint))
    }

  }, root);

  const initialHash = location.hash;
  const frame = requestAnimationFrame(() => {
    if (lenis) ScrollTrigger.refresh();
    if (initialHash && location.hash === initialHash) anchor(initialHash);
  });
  document.fonts.ready.then(() => {
    if (!signal.aborted && lenis) ScrollTrigger.refresh();
  });

  return () => {
    controller.abort();
    cancelAnimationFrame(frame);
    cleanup.forEach(fn => fn());
    curtain?.revert();
    context.revert();
    if (lenis) {
      gsap.ticker.remove(tick);
      lenis.destroy();
    }
    history.scrollRestoration = restoration;
    html.style.overflow = overflow;
    root.classList.remove("motion");
    root.style.removeProperty("--bg");
    root.style.removeProperty("--fg");
    nav.classList.remove("is-open", "is-solid", "is-light", "away");
    thread.style.removeProperty("transform");
    $("#gesteProg").style.removeProperty("transform");
    menu.style.removeProperty("clip-path");
    menu.style.removeProperty("visibility");
    menu.inert = true;
    menu.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Ouvrir le menu");
    $(".nav__logo").inert = $(".nav__cta").inert = false;
    nav.inert = $("main").inert = $("#footer").inert = false;
    loader.hidden = true;
  };
}
