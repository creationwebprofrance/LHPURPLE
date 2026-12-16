// Hero : the video of the eye sits in the dark. The pointer is a ring light:
// inside the ring the skin takes its real colour back, the ring itself glows
// like the lamp of the studio and splits the colours a little at its edge.
import * as THREE from 'three'

const vert = /* glsl */ `
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`

const frag = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform sampler2D uTex;
uniform vec2 uRes, uTexRes, uMouse, uDrift, uCenter;
uniform float uZoom;
uniform float uRadius, uReveal, uTime, uPress;

vec2 cover(vec2 uv){
  float rs = uRes.x / uRes.y, ri = uTexRes.x / uTexRes.y;
  vec2 s = rs > ri ? vec2(1., ri / rs) : vec2(rs / ri, 1.);
  return (uv - .5) * s / uZoom + uCenter;
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }

void main(){
  vec2 px = vUv * uRes;
  vec2 uv = cover(vUv) + uDrift;              // a slow parallax with the pointer
  uv = (uv - uCenter) * (1.06 - .03 * uReveal) + uCenter;  // the shot settles in as the eye opens

  float d = distance(px, uMouse) / uRadius;
  float ringW = .055 + .02 * uPress;
  float ring = exp(-pow((d - 1.) / ringW, 2.));
  float inner = smoothstep(1.25, .15, d);

  // colours split along the ring, like light through a lens
  vec2 dir = normalize(px - uMouse + 1e-4) / uRes;
  float ca = ring * 6. + inner * 1.5;
  vec3 col;
  col.r = texture2D(uTex, uv + dir * ca).r;
  col.g = texture2D(uTex, uv).g;
  col.b = texture2D(uTex, uv - dir * ca).b;

  // outside the light: the room at night, plum and violet
  float l = dot(col, vec3(.299,.587,.114));
  vec3 night = mix(vec3(.05,.025,.07), vec3(.42,.27,.62), pow(l, 1.15)) * .62;
  night += col * .08;
  // inside: the true colours, slightly warmed by the lamp
  vec3 lit = col * vec3(1.1, 1.03, 1.08) * 1.22;
  vec3 c = mix(night, lit, inner);

  // the lamp itself
  vec3 lamp = mix(vec3(.80,.58,1.), vec3(1.), .55);
  c += lamp * ring * (.85 + .15 * sin(uTime * 2.));
  c += vec3(.55,.3,1.) * exp(-pow((d - 1.) / .35, 2.)) * .12; // halo

  // vignette + grain
  vec2 q = vUv - .5;
  c *= 1. - dot(q, q) * 1.1;
  c += (hash(px + fract(uTime)) - .5) * .035;
  gl_FragColor = vec4(c * uReveal, 1.);
}`

export function initHero() {
  const canvas = document.getElementById('heroGl')
  const video = document.getElementById('heroVideo')
  const hero = document.getElementById('hero')
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6))
  const scene = new THREE.Scene()
  const camera = new THREE.Camera()

  const uniforms = {
    uTex: { value: null }, uRes: { value: new THREE.Vector2() }, uTexRes: { value: new THREE.Vector2(16, 9) },
    uMouse: { value: new THREE.Vector2() }, uDrift: { value: new THREE.Vector2() },
    uCenter: { value: new THREE.Vector2(.5, .5) }, uZoom: { value: 1 },
    uRadius: { value: 200 }, uReveal: { value: 0 }, uTime: { value: 0 }, uPress: { value: 0 },
  }
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms })))

  // poster first, the video takes over as soon as it plays
  new THREE.TextureLoader().load('/media/hero_poster.jpg', (t) => {
    if (uniforms.uTex.value) return
    t.colorSpace = THREE.SRGBColorSpace
    uniforms.uTex.value = t
    uniforms.uTexRes.value.set(t.image.width, t.image.height)
  })
  const vt = new THREE.VideoTexture(video)
  vt.colorSpace = THREE.SRGBColorSpace
  video.addEventListener('playing', () => {
    uniforms.uTex.value = vt
    uniforms.uTexRes.value.set(video.videoWidth || 16, video.videoHeight || 9)
  })
  const play = () => video.play().catch(() => {})
  play()
  addEventListener('pointerdown', play, { once: true })

  let W = 0, H = 0
  const size = () => {
    W = hero.clientWidth; H = hero.clientHeight
    renderer.setSize(W, H, false)
    uniforms.uRes.value.set(W * renderer.getPixelRatio(), H * renderer.getPixelRatio())
    radius = Math.min(W, H) * (W < 700 ? .3 : .24)
    // wide screens: zoom in and push the eye to the right, clear of the title
    const wide = W / H > 1.15
    uniforms.uZoom.value = wide ? 1.5 : 1
    uniforms.uCenter.value.set(wide ? .31 : .45, wide ? .47 : .5)
  }
  let radius = 200
  size()
  addEventListener('resize', size)

  // the light follows the pointer with a little lag; with no pointer it wanders
  const target = { x: W * .7, y: H * .45 }, cur = { x: W * .7, y: H * .45 }
  let lastMove = -10, pressed = 0
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect()
    target.x = e.clientX - r.left; target.y = e.clientY - r.top; lastMove = performance.now() / 1000
  })
  hero.addEventListener('pointerdown', () => (pressed = 1))
  addEventListener('pointerup', () => (pressed = 0))

  let visible = true
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(hero)

  return {
    uniforms,
    render(t) {
      if (!visible) { video.paused || video.pause(); return }
      if (video.paused && uniforms.uReveal.value > 0) play()
      // idle: a slow figure of eight around the eye
      if (t - lastMove > (fine ? 2.5 : 1.2)) {
        target.x = W * ((W > H * 1.15 ? .7 : .5) + .14 * Math.sin(t * .45))
        target.y = H * (.42 + .12 * Math.sin(t * .9))
      }
      cur.x += (target.x - cur.x) * .085
      cur.y += (target.y - cur.y) * .085
      const pr = renderer.getPixelRatio()
      uniforms.uMouse.value.set(cur.x * pr, (H - cur.y) * pr)
      uniforms.uDrift.value.set((cur.x / W - .5) * -.012, (cur.y / H - .5) * .012)
      uniforms.uPress.value += (pressed - uniforms.uPress.value) * .12
      uniforms.uRadius.value = radius * pr * (1 + .04 * Math.sin(t * 1.3) - .12 * uniforms.uPress.value)
      uniforms.uTime.value = t
      renderer.render(scene, camera)
    },
  }
}
