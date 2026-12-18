'use client'

import { Fragment, useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { Reflector } from 'three/addons/objects/Reflector.js'
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRouter } from 'next/navigation'
import { projects } from './content'

// Scroll timeline across the pinned stage (0 to 1)
const HERO_OUT = 0.1 // hero text starts to leave
const ZOOM_END = 0.34 // camera has arrived at the screen
const OPEN_START = 0.015 // lid starts to open
const OPEN_END = 0.22 // lid fully open
const WORK_END = 0.72 // last project done: camera pulls back, the screen shows the catalogue
const MORE_IN = 0.8 // pulled back: "see more of our work" on the left, the catalogue on the screen
const CLOSE_START = 0.9 // lid closes and the maroon gives way to the page colour
const CATALOGUE = { light: '/work/catalogue-light.webp', dark: '/work/catalogue-dark.webp' }
// The catalogue capture: the real page at 1905 px wide (a 1920 window less its scrollbar), cut to the screen's shape
export const CAP_W = 1905
export const CAP_H = 1230
const OVERSCAN = 0.97 // the screen ends just past the window edges, so no bezel shows
const LID_CLOSED = 1.9 // radians from the open pose to shut (checked in a render)
// Stage background: start colour and zoomed-in colour, per theme
const THEME = {
  light: { start: new THREE.Color('#94958d'), end: new THREE.Color('#3c030a') },
  dark: { start: new THREE.Color('#140306'), end: new THREE.Color('#1f0408') },
}
const isDark = () => document.documentElement.dataset.theme === 'dark'

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const clamp01 = (t: number) => Math.min(1, Math.max(0, t))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t

const headline = 'AI that does the busywork.'

export default function Stage({ mail }: { mail: string }) {
  const stageRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const workRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const moreRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const api = useRef<{ open: (i: number) => void; close: () => void; more: () => void } | null>(null)
  const [active, setActive] = useState(0)
  const [failed, setFailed] = useState(false)
  const [detail, setDetail] = useState<number | null>(null)
  const [overlayOn, setOverlayOn] = useState(false)

  useEffect(() => {
    const stage = stageRef.current!
    const canvas = canvasRef.current!
    const pin = stage.querySelector<HTMLElement>('.stage-pin')!
    let inWork = false
    let inMore = false
    gsap.registerPlugin(ScrollTrigger)
    gsap.ticker.lagSmoothing(0) // keep tweens on real time on slow devices
    window.scrollTo(0, 0)
    // No loading screen: the page is usable at once, the hero text rises in, and the laptop fades in when ready
    document.documentElement.classList.add('is-loaded')
    let done = false
    const finish = () => {
      if (done) return
      done = true
      canvas.style.opacity = '1'
      ScrollTrigger.refresh()
    }
    const safety = setTimeout(finish, 12000)

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      setFailed(true)
      finish()
      return
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap

    const scene = new THREE.Scene()
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    const key = new THREE.DirectionalLight('#fff4e8', 1.4)
    key.position.set(3, 6, 4)
    key.castShadow = true
    key.shadow.mapSize.set(2048, 2048)
    key.shadow.camera.left = -5
    key.shadow.camera.right = 5
    key.shadow.camera.top = 5
    key.shadow.camera.bottom = -5
    key.shadow.camera.near = 0.5
    key.shadow.camera.far = 20
    key.shadow.radius = 8
    key.shadow.bias = -0.0004
    scene.add(key)

    const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 100)
    const pivot = new THREE.Group() // rotated and moved for the hero pose
    scene.add(pivot)

    // Screen: two textures cross-faded in a tiny shader
    let dirty = true
    const loader = new THREE.TextureLoader()
    const textures = projects.map((p) => {
      const t = loader.load(p.image, () => (dirty = true))
      t.flipY = true // this model's screen UVs run bottom-up (checked in a render)
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = renderer.capabilities.getMaxAnisotropy()
      return t
    })
    const catTex = (['light', 'dark'] as const).map((k) => {
      const t = loader.load(CATALOGUE[k], () => (dirty = true))
      t.flipY = true
      t.colorSpace = THREE.SRGBColorSpace
      t.anisotropy = renderer.capabilities.getMaxAnisotropy()
      return t
    })
    const texAt = (i: number) => (i < projects.length ? textures[i] : catTex[isDark() ? 1 : 0])
    const toMore = { value: 0 } // clicking "View more" swings the laptop to face the camera
    const uniforms = { uA: { value: textures[0] }, uB: { value: textures[0] }, uMix: { value: 0 } }
    const screenMat = new THREE.ShaderMaterial({
      uniforms,
      side: THREE.DoubleSide,
      toneMapped: false,
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: /* glsl */ `
        uniform sampler2D uA; uniform sampler2D uB; uniform float uMix;
        varying vec2 vUv;
        void main() {
          gl_FragColor = mix(texture2D(uA, vUv), texture2D(uB, vUv), uMix);
          #include <colorspace_fragment>
        }`,
    })

    // Geometry facts filled in once the model loads
    const screenCenter = new THREE.Vector3()
    const screenNormal = new THREE.Vector3(0, 0, 1)
    const screenSize = new THREE.Vector2(1, 0.65)
    let hinge: THREE.Group | null = null
    const studio: THREE.Object3D[] = [] // shared studio set, tinted per theme
    let tintMat: THREE.MeshStandardMaterial
    let darkAlpha: THREE.Texture
    let lightAlpha: THREE.Texture
    let shadowFloor: THREE.Mesh
    let fade: THREE.Mesh
    let sheen: THREE.Mesh
    let fadeMat: THREE.MeshBasicMaterial
    let mirrorColor: THREE.Color
    const floorOnly: THREE.Object3D[] = [] // mirror and tint, dark mode only
    let glowLight: THREE.RectAreaLight
    let spotLight: THREE.SpotLight
    const sunny: THREE.Object3D[] = [] // light mode only
    let dark = isDark()
    function applyTheme() {
      dark = isDark()
      if (!tintMat) return // model still loading; applied once it is ready
      // Dark: mirror floor. Light: no floor plane at all (no seam), just a soft shadow on the page colour
      studio.forEach((o) => (o.visible = true))
      floorOnly.forEach((o) => (o.visible = dark))
      fade.visible = !dark
      sheen.visible = false
      shadowFloor.visible = !dark
      mirrorColor.set(dark ? 0x777777 : 0x8a8a8a)
      sunny.forEach((o) => (o.visible = false))
      tintMat.color.set(dark ? '#1a0306' : '#5f6059')
      tintMat.alphaMap = dark ? darkAlpha : lightAlpha
      tintMat.needsUpdate = true
      glowLight.color.set(dark ? '#e6c9a6' : '#fff1e0')
      glowLight.intensity = dark ? 3 : 3
      spotLight.intensity = dark ? 120 : 90
      scene.environmentIntensity = dark ? 0.18 : 0.7
      scene.fog = dark ? new THREE.Fog('#140306', 7, 15) : null
      renderer.toneMappingExposure = dark ? 1.1 : 1.35
      if (ready) layout()
      dirty = true
    }
    const themeObserver = new MutationObserver(applyTheme)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    let ready = false
    let progress = 0
    let shown = 0
    const fill = { value: 0 } // 0: project view, 1: screen fills the window

    const gltfLoader = new GLTFLoader()
    gltfLoader.setMeshoptDecoder(MeshoptDecoder)
    gltfLoader.load(
      '/models/macbook.glb',
      (gltf) => {
        const model = gltf.scene
        // Normalise: about 3 units wide, centred on the origin
        const box = new THREE.Box3().setFromObject(model)
        const size = box.getSize(new THREE.Vector3())
        model.scale.setScalar(3 / Math.max(size.x, size.z))
        box.setFromObject(model)
        model.position.sub(box.getCenter(new THREE.Vector3()))
        pivot.add(model)
        // Measure in the rest pose; frame() applies the scroll pose afterwards
        pivot.position.set(0, 0, 0)
        pivot.rotation.set(0, 0, 0)
        pivot.updateMatrixWorld(true)

        let screen: THREE.Mesh | undefined
        const meshes: THREE.Mesh[] = []
        model.traverse((o) => {
          const m = o as THREE.Mesh
          if (!m.isMesh) return
          meshes.push(m)
          const mat = m.material as THREE.MeshStandardMaterial
          if (mat.name === 'sfCQkHOWyrsLmor' || (mat.emissiveMap && mat.emissiveIntensity > 1)) screen = m
        })
        if (!screen) {
          setFailed(true)
          finish()
          return
        }
        screen.material = screenMat

        const sBox = new THREE.Box3().setFromObject(screen)
        sBox.getCenter(screenCenter)
        const full = new THREE.Box3().setFromObject(model)
        const modelCenter = full.getCenter(new THREE.Vector3())

        // Average the vertex normals to find which way the display faces
        const n = screen.geometry.getAttribute('normal')
        const avg = new THREE.Vector3()
        for (let i = 0; i < n.count; i++) avg.add(new THREE.Vector3().fromBufferAttribute(n, i))
        avg.normalize().applyMatrix3(new THREE.Matrix3().getNormalMatrix(screen.matrixWorld)).normalize()
        const toBase = modelCenter.clone().sub(screenCenter)
        toBase.y = 0
        if (avg.dot(toBase) < 0 && Math.abs(avg.y) < 0.95) avg.negate()
        screenNormal.copy(avg)
        const sz = sBox.getSize(new THREE.Vector3())
        screenSize.set(sz.x, Math.hypot(sz.y, sz.z))

        // Lid: every part that rises well above the base turns on a hinge at its bottom edge
        const height = full.max.y - full.min.y
        const lid = meshes.filter((m) => new THREE.Box3().setFromObject(m).max.y - full.min.y > 0.3 * height)
        const lidBox = new THREE.Box3()
        lid.forEach((m) => lidBox.expandByObject(m))
        // Short parts sitting fully inside the lid's back edge (the black hinge bar) go with it
        meshes.forEach((m) => {
          if (lid.includes(m)) return
          const b = new THREE.Box3().setFromObject(m)
          if (b.min.z >= lidBox.min.z && b.max.z <= lidBox.max.z + 0.02) lid.push(m)
        })
        hinge = new THREE.Group()
        hinge.position.set(0, lidBox.min.y, lidBox.max.z)
        pivot.add(hinge)
        hinge.updateMatrixWorld(true)
        lid.forEach((m) => hinge!.attach(m))

        // Plinth: a maroon base the laptop rests on, catching its shadow
        meshes.forEach((m) => (m.castShadow = true))
        // Space Grey: recolour the light metal parts, leave keys, glass and black parts alone
        const spaceGrey = new THREE.Color('#6e6f73')
        meshes.forEach((m) => {
          if (m === screen) return
          const mat = m.material as THREE.MeshStandardMaterial
          if (!mat.isMeshStandardMaterial || mat.metalness < 0.5) return
          const c = mat.color
          if (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b > 0.35) mat.color.copy(spaceGrey)
        })
        const plinth = new THREE.Mesh(
          new THREE.CylinderGeometry(2.05, 2.05, 0.22, 96),
          new THREE.MeshStandardMaterial({ color: '#3c030a', roughness: 0.9, metalness: 0, envMapIntensity: 0.25 }),
        )
        plinth.position.y = full.min.y - 0.11
        plinth.receiveShadow = true
        pivot.add(plinth)
        // Soft contact shadow right under the laptop
        const c = document.createElement('canvas')
        c.width = c.height = 256
        const g = c.getContext('2d')!
        const grad = g.createRadialGradient(128, 128, 10, 128, 128, 128)
        grad.addColorStop(0, 'rgba(0,0,0,0.7)')
        grad.addColorStop(0.6, 'rgba(0,0,0,0.35)')
        grad.addColorStop(1, 'rgba(0,0,0,0)')
        g.fillStyle = grad
        g.fillRect(0, 0, 256, 256)
        const contact = new THREE.Mesh(
          new THREE.PlaneGeometry(3.8, 3.4),
          new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false }),
        )
        contact.rotation.x = -Math.PI / 2
        contact.position.y = full.min.y + 0.003
        pivot.add(contact)

        // Dark mode studio: reflective floor, spotlight, light from the screen, fog
        const floorY = full.min.y
        const mirror = new Reflector(new THREE.CircleGeometry(9, 64), {
          textureWidth: 1024,
          textureHeight: 1024,
          color: 0x777777,
        })
        mirror.rotation.x = -Math.PI / 2
        mirror.position.y = floorY - 0.001
        // Floor tint: see-through near the laptop (the mirror shows), solid out at the mirror's rim, then fog takes over
        const fc = document.createElement('canvas')
        fc.width = fc.height = 256
        const fx = fc.getContext('2d')!
        const fg = fx.createRadialGradient(128, 128, 0, 128, 128, 128)
        fg.addColorStop(0, '#c8c8c8')
        fg.addColorStop(0.2, '#d8d8d8')
        fg.addColorStop(0.3, '#fff')
        fg.addColorStop(1, '#fff')
        fx.fillStyle = fg
        fx.fillRect(0, 0, 256, 256)
        tintMat = new THREE.MeshStandardMaterial({ color: '#1a0306', roughness: 0.6, transparent: true, alphaMap: darkAlpha = new THREE.CanvasTexture(fc) })
        {
          // Light mode: a pool of smoked glass that melts into the page colour at its rim
          const lc = document.createElement('canvas')
          lc.width = lc.height = 256
          const lx = lc.getContext('2d')!
          const lg = lx.createRadialGradient(128, 128, 0, 128, 128, 128)
          lg.addColorStop(0, '#e6e6e6')
          lg.addColorStop(0.16, '#b0b0b0')
          lg.addColorStop(0.3, '#000')
          lg.addColorStop(1, '#000')
          lx.fillStyle = lg
          lx.fillRect(0, 0, 256, 256)
          lightAlpha = new THREE.CanvasTexture(lc)
        }
        const tint = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), tintMat)
        floorOnly.push(tint)
        tint.rotation.x = -Math.PI / 2
        tint.position.y = floorY
        tint.receiveShadow = true
        const spot = new THREE.SpotLight('#f3dcc4', 120, 30, 0.42, 0.9, 1.6)
        spot.position.set(-1.5, 9, 3.5)
        spot.target.position.set(0, floorY, 0)
        spot.castShadow = true
        spot.shadow.mapSize.set(2048, 2048)
        spot.shadow.radius = 6
        RectAreaLightUniformsLib.init()
        const glow = new THREE.RectAreaLight('#e6c9a6', 3, 2.9, 1.8)
        glow.position.copy(screenCenter).add(new THREE.Vector3(0, 0.1, 0.25))
        glow.lookAt(screenCenter.x, floorY, screenCenter.z + 3)
        glowLight = glow
        spotLight = spot
        mirrorColor = (mirror.material as THREE.ShaderMaterial).uniforms.color.value as THREE.Color
        // Light mode: the mirror fades out into the page colour, so the reflection has no edge.
        // toneMapped=false keeps this colour identical to the page background.
        fadeMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: false, toneMapped: false })
        {
          const c2 = document.createElement('canvas')
          c2.width = c2.height = 256
          const x2 = c2.getContext('2d')!
          const g2 = x2.createRadialGradient(128, 128, 0, 128, 128, 128)
          g2.addColorStop(0, '#999')
          g2.addColorStop(0.3, '#999')
          g2.addColorStop(0.85, '#fff')
          g2.addColorStop(1, '#fff')
          x2.fillStyle = g2
          x2.fillRect(0, 0, 256, 256)
          fadeMat.alphaMap = new THREE.CanvasTexture(c2)
        }
        fade = new THREE.Mesh(new THREE.PlaneGeometry(18.2, 18.2), fadeMat)
        fade.rotation.x = -Math.PI / 2
        fade.position.y = floorY + 0.004
        fade.renderOrder = 2
        pivot.add(fade)
        // Light mode: a soft pool of light on the glass, brighter toward the viewer, so the surface reads as a glossy table
        {
          const c3 = document.createElement('canvas')
          c3.width = c3.height = 256
          const x3 = c3.getContext('2d')!
          const g3 = x3.createRadialGradient(128, 150, 0, 128, 150, 128)
          g3.addColorStop(0, 'rgba(255,250,240,0.85)')
          g3.addColorStop(0.45, 'rgba(255,250,240,0.35)')
          g3.addColorStop(1, 'rgba(255,250,240,0)')
          x3.fillStyle = g3
          x3.fillRect(0, 0, 256, 256)
          sheen = new THREE.Mesh(
            new THREE.PlaneGeometry(16, 16),
            new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c3), transparent: true, depthWrite: false, fog: false, toneMapped: false }),
          )
          sheen.rotation.x = -Math.PI / 2
          sheen.position.set(0.8, floorY + 0.003, 1.2)
          sheen.renderOrder = 1
          pivot.add(sheen)
        }
        shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.ShadowMaterial({ opacity: 0.18 }))
        shadowFloor.rotation.x = -Math.PI / 2
        shadowFloor.position.y = floorY + 0.002
        shadowFloor.receiveShadow = true
        pivot.add(shadowFloor)
        studio.push(mirror, tint, spot, spot.target, glow)
        studio.forEach((o) => pivot.add(o))
        sunny.push(plinth, contact, key)

        ready = true
        applyTheme()
        layout()
        finish()
      },
      undefined,
      () => {
        setFailed(true)
        finish()
      },
    )

    // Poses, recomputed on resize
    const heroCam = new THREE.Vector3()
    const heroLook = new THREE.Vector3()
    const endCam = new THREE.Vector3()
    const fillCam = new THREE.Vector3()
    const moreCam = new THREE.Vector3()
    const moreLook = new THREE.Vector3()
    let heroX = 1.45
    let mobile = false

    function layout() {
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      mobile = w < 760

      const vfov = THREE.MathUtils.degToRad(camera.fov)
      const hfov = 2 * Math.atan(Math.tan(vfov / 2) * camera.aspect)
      // Project view: screen to the right of the caption (below it on phones)
      const fitW = screenSize.x / 2 / Math.tan(hfov / 2) / (mobile ? 0.94 : 0.58)
      const fitH = screenSize.y / 2 / Math.tan(vfov / 2) / (mobile ? 0.5 : 0.7)
      endCam.copy(screenCenter).addScaledVector(screenNormal, Math.max(fitW, fitH))
      if (!mobile) endCam.x -= screenSize.x * 0.3
      else endCam.y -= screenSize.x * 0.5
      // Details view: the screen covers the whole window
      const cover = Math.min(screenSize.x / 2 / Math.tan(hfov / 2), screenSize.y / 2 / Math.tan(vfov / 2)) * 0.97
      fillCam.copy(screenCenter).addScaledVector(screenNormal, cover)
      // "View more" end pose: the screen fills the window width with its top edge at the top of the window,
      // exactly where the real page starts. Narrow windows fall back to the centred cover pose.
      if (w / h >= CAP_W / CAP_H) {
        const d = (screenSize.x / 2 / Math.tan(hfov / 2)) * OVERSCAN
        const halfView = d * Math.tan(vfov / 2)
        const up = new THREE.Vector3().crossVectors(screenNormal, new THREE.Vector3(1, 0, 0)).normalize()
        moreLook.copy(screenCenter).addScaledVector(up, screenSize.y / 2 - halfView)
        moreCam.copy(moreLook).addScaledVector(screenNormal, d)
      } else {
        moreLook.copy(screenCenter)
        moreCam.copy(screenCenter).addScaledVector(screenNormal, cover)
      }

      const heroDist = mobile ? 14 : 8.6
      heroCam.set(0, 2.1, heroDist)
      heroLook.set(0, mobile ? -0.9 : 0.2, 0)
      // Keep the laptop in the right half whatever the window shape
      heroX = mobile ? 0 : Math.tan(hfov / 2) * heroDist * 0.5
      dirty = true
    }

    // Mouse tilt in the hero
    let tx = 0
    let ty = 0
    let cx = 0
    let cy = 0
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5
      ty = e.clientY / window.innerHeight - 0.5
    }
    window.addEventListener('pointermove', onMove)

    const look = new THREE.Vector3()
    const endLook = new THREE.Vector3()
    const base = new THREE.Vector3()
    function frame() {
      cx += (tx - cx) * 0.06
      cy += (ty - cy) * 0.06
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.0005) dirty = true
      if (!dirty) return
      dirty = false

      const zIn = ease(clamp01((progress - HERO_OUT) / (ZOOM_END - HERO_OUT)))
      const zOut = ease(clamp01((progress - WORK_END) / (MORE_IN - WORK_END)))
      const shut = ease(clamp01((progress - CLOSE_START) / (1 - CLOSE_START)))
      const boost = toMore.value
      // z: camera and pose (pulls back after the projects); zc: colour (stays maroon until the lid closes)
      const z = Math.max(zIn * (1 - zOut), boost)
      const zc = Math.max(zIn * (1 - ease(clamp01((progress - CLOSE_START) / (0.97 - CLOSE_START)))), boost)
      const open = ease(clamp01((progress - OPEN_START) / (OPEN_END - OPEN_START))) * (1 - shut * (1 - boost))
      if (glowLight) glowLight.intensity = (dark ? 3 : 3) * open // screen light only when open
      if (hinge) hinge.rotation.x = LID_CLOSED * (1 - open) // closed on the landing page, opens on scroll, both themes

      const still = 1 - z
      pivot.rotation.y = lerp(mobile ? -0.35 : -0.42, 0, z) + cx * 0.4 * still
      pivot.rotation.x = 0 // the floor must stay level
      pivot.position.x = lerp(heroX, 0, z)
      pivot.position.y = lerp(mobile ? -2.0 : 0, 0, z)
      scene.updateMatrixWorld(true)

      endLook.copy(endCam).addScaledVector(screenNormal, -1)
      base.lerpVectors(heroCam, endCam, z)
      look.lerpVectors(heroLook, endLook, z)
      if (boost > 0) {
        camera.position.lerpVectors(base, moreCam, boost)
        look.lerp(moreLook, boost)
      } else {
        const f = ease(fill.value)
        camera.position.lerpVectors(base, fillCam, f)
        look.lerp(screenCenter, f)
      }
      camera.lookAt(look)

      if (glowRef.current) glowRef.current.style.opacity = String(1 - zc)
      const t = dark ? THEME.dark : THEME.light
      const bg = '#' + t.start.clone().lerp(t.end, zc).getHexString()
      if (scene.fog) (scene.fog as THREE.Fog).color.set(bg)
      if (fadeMat) fadeMat.color.set(bg)
      if (!dark && mirrorColor) {
        // Light mode: the reflection and shadow melt away as the stage zooms into the projects
        const k = 1 - zc
        mirrorColor.setRGB(0.25 * k + 0.0 * (1 - k), 0.25 * k, 0.25 * k)
        ;(shadowFloor.material as THREE.ShadowMaterial).opacity = 0.18 * k
      }
      // The mirror reflects the scene background: give it the page colour in light mode (it would be black on a clear canvas)
      if (dark) scene.background = null
      else if (scene.background instanceof THREE.Color) scene.background.set(bg)
      else scene.background = new THREE.Color(bg)
      stage.style.backgroundColor = bg
      document.documentElement.style.setProperty('--nav-bg', progress >= 0.995 ? '#' + t.start.getHexString() : bg)
      renderer.render(scene, camera)
    }
    renderer.setAnimationLoop(frame)

    // The fixed nav turns cream over maroon: the zoomed stage and the contact block
    let stageDark = false
    let contactDark = false
    const setNav = () => {
      document.documentElement.classList.toggle('nav-dark', stageDark || contactDark)
      document.documentElement.classList.toggle('nav-contact', contactDark)
    }
    const contactSt = ScrollTrigger.create({
      trigger: '#contact',
      start: 'top 36px',
      refreshPriority: -1, // measure after the pinned process section adds its length
      end: 'bottom top',
      onToggle: (self) => {
        contactDark = self.isActive
        setNav()
      },
    })

    // Scroll drives everything
    const st = ScrollTrigger.create({
      trigger: stage,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        progress = self.progress
        dirty = true
        stageDark = progress > (HERO_OUT + ZOOM_END) / 2 && progress < CLOSE_START + 0.05
        setNav()
        const hero = heroRef.current
        const work = workRef.current
        if (hero) {
          const t = clamp01((progress - HERO_OUT * 0.4) / (HERO_OUT * 1.2))
          hero.style.opacity = String(1 - t)
          hero.style.transform = `translateY(${-24 * t}px)`
          hero.style.visibility = t >= 1 ? 'hidden' : 'visible'
        }
        inWork = progress > ZOOM_END - 0.01 && progress < WORK_END
        const more = moreRef.current
        const m =
          clamp01((progress - WORK_END - 0.04) / (MORE_IN - WORK_END - 0.04)) *
          (1 - clamp01((progress - CLOSE_START) / 0.04))
        inMore = m > 0.5
        if (more) {
          more.style.opacity = String(m)
          more.style.transform = `translateY(${(1 - m) * 16}px)`
          more.style.visibility = m <= 0 ? 'hidden' : 'visible'
        }
        pin.classList.toggle('is-clickable', inWork || inMore)
        if (work) {
          const t = clamp01((progress - ZOOM_END + 0.04) / 0.06)
          work.style.opacity = String(t * (1 - clamp01((progress - WORK_END) / 0.03)))
          work.style.visibility = t <= 0 ? 'hidden' : 'visible'
        }
        const idx =
          progress >= WORK_END
            ? projects.length
            : Math.min(
                projects.length - 1,
                Math.max(0, Math.floor(((progress - ZOOM_END) / (WORK_END - ZOOM_END)) * projects.length)),
              )
        if (idx !== shown) {
          shown = idx
          setActive(Math.min(idx, projects.length - 1))
          gsap.killTweensOf(uniforms.uMix)
          uniforms.uA.value = uniforms.uMix.value > 0.5 ? uniforms.uB.value : uniforms.uA.value
          uniforms.uB.value = texAt(idx)
          uniforms.uMix.value = 0
          gsap.to(uniforms.uMix, {
            value: 1,
            duration: 0.45,
            ease: 'power2.out',
            onUpdate: () => (dirty = true),
            onComplete: () => {
              uniforms.uA.value = texAt(idx)
              uniforms.uMix.value = 0
              dirty = true
            },
          })
        }
      },
    })

    // Details: fly into the screen, then hand over to the full-window page
    let busy = false
    const onCanvasClick = () => {
      if (inWork) api.current?.open(shown)
      else if (inMore) api.current?.more()
    }
    canvas.addEventListener('click', onCanvasClick)
    const lock = (on: boolean) => {
      document.documentElement.style.overflow = on ? 'hidden' : ''
      stage.classList.toggle('is-detail', on)
      document.documentElement.classList.toggle('detail-open', on) // nav glides away with the zoom
    }
    api.current = {
      // "View more": the laptop turns to the camera, the screen fills the window, then the real catalogue takes over
      more: () => {
        if (busy || !ready) return
        busy = true
        lock(true)
        const src = CATALOGUE[isDark() ? 'dark' : 'light']
        router.prefetch('/work')
        sessionStorage.setItem('zyon-more', '1')
        const pre = new Image() // decoded ahead, so the handoff image paints on its first frame
        pre.src = src
        pre.decode?.().catch(() => {})
        // One eased value drives the turn and the zoom together, so the camera never slows and restarts
        gsap.to(toMore, {
          value: 1,
          duration: 1.9,
          ease: 'power2.inOut',
          onUpdate: () => (dirty = true),
          onComplete: () => {
            // The screen now fills the window: an identical image takes over and stays across the page change
            // Attached directly (not through React) so it is on screen in this very frame
            // Same size and place as the screen in the 3D frame
            const W = window.innerWidth
            const H = window.innerHeight
            const wide = W / H >= CAP_W / CAP_H
            const s0 = wide ? W / CAP_W / OVERSCAN : Math.max(W / CAP_W, H / CAP_H) / OVERSCAN
            const ty = wide ? 0 : H / 2 - (CAP_H * s0) / 2
            pre.className = 'handoff'
            pre.setAttribute('aria-hidden', 'true')
            pre.alt = ''
            pre.style.width = `${CAP_W}px`
            pre.style.height = `${CAP_H}px`
            pre.style.transform = `translate(-50%, ${ty}px) scale(${s0})`
            document.body.appendChild(pre)
            // Change page only after the image has painted
            requestAnimationFrame(() => requestAnimationFrame(() => router.push('/work')))
          },
        })
      },
      open: (i) => {
        if (busy || !ready) return
        busy = true
        lock(true)
        setDetail(i)
        gsap.to(fill, {
          value: 1,
          duration: 1,
          ease: 'none',
          onUpdate: () => (dirty = true),
          onComplete: () => {
            setOverlayOn(true)
            busy = false
          },
        })
      },
      close: () => {
        if (busy) return
        busy = true
        setOverlayOn(false)
        gsap.to(fill, {
          value: 0,
          duration: 0.9,
          delay: 0.25,
          ease: 'none',
          onUpdate: () => (dirty = true),
          onComplete: () => {
            lock(false)
            setDetail(null)
            busy = false
          },
        })
      },
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') api.current?.close()
    }
    window.addEventListener('keydown', onKey)

    const ro = new ResizeObserver(() => {
      layout()
      if (!busy) ScrollTrigger.refresh() // never re-measure mid-zoom
    })
    ro.observe(canvas)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('keydown', onKey)
      themeObserver.disconnect()
      canvas.removeEventListener('click', onCanvasClick)
      clearTimeout(safety)
      ro.disconnect()
      st.kill()
      contactSt.kill()
      renderer.setAnimationLoop(null)
      renderer.dispose()
      pmrem.dispose()
      textures.forEach((t) => t.dispose())
      catTex.forEach((t) => t.dispose())
      lock(false)
    }
  }, [])

  const p = projects[active]
  const d = detail === null ? null : projects[detail]
  return (
    <section ref={stageRef} className="stage" aria-label="Introduction and work">
      {/* Anchor where the camera has reached the screen: stage height 700vh, pin 100vh */}
      <span id="work" className="work-anchor" style={{ top: `${ZOOM_END * 600 + 2}vh` }} />
      <div className="stage-pin">
        <div ref={glowRef} className="stage-glow" aria-hidden="true" />
        {failed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="stage-fallback" src={projects[0].image} alt={`${projects[0].name} screenshot`} />
        ) : (
          <canvas ref={canvasRef} className="stage-canvas" aria-hidden="true" />
        )}

        <div ref={heroRef} className="hero wrap">
          <div className="hero-text">
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              AI studio · now taking projects
            </p>
            <h1 aria-label={headline}>
              {headline.split(' ').map((w, i) => (
                <Fragment key={i}>
                  <span className={`word${i >= 4 ? ' hl' : ''}`} aria-hidden="true">
                    <span style={{ ['--i' as string]: i }}>
                      {Array.from(w).map((ch, k) => (
                        <span className="hch" key={k}>
                          {ch}
                        </span>
                      ))}
                    </span>
                  </span>{' '}
                </Fragment>
              ))}
            </h1>
            <p className="hero-sub">
              Zyon Lab is a small engineering studio. We build assistants that answer, book and sort, and the products
              around them, then stay on after launch.
            </p>
            <div className="actions hero-actions">
              <a className="btn" href={mail}>
                Start a project
              </a>
              <a className="btn-text" href="#work">
                See our work
              </a>
            </div>
          </div>
          <div className="hero-meta">
            <span>Q&amp;Ace · GymMind · Voice receptionist</span>
            <span>Scroll to open the work</span>
            <span>© 2026 Zyon Lab</span>
          </div>
        </div>

        <div ref={workRef} className="work wrap" style={{ opacity: 0, visibility: 'hidden' }}>
          <div className="work-caption" aria-live="polite">
            <p className="counter">
              {String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
            </p>
            <h2>{p.name}</h2>
            <p className="work-kind">{p.kind}</p>
            <p className="work-summary">{p.summary}</p>
            <p className="work-stack">{p.stack}</p>
            <div className="work-actions">
              <button type="button" className="btn btn-light btn-sm" onClick={() => api.current?.open(active)}>
                View details
              </button>
              <a className="btn-text btn-text-light" href={p.url} target="_blank" rel="noreferrer">
                Open the live app
              </a>
            </div>
          </div>
        </div>
        <div ref={moreRef} className="more wrap" style={{ opacity: 0, visibility: 'hidden' }}>
          <div className="more-text">
            <p className="counter">All work</p>
            <h2>Want to see more of our work?</h2>
            <p className="work-summary">Every project and case study in one place, with what we built and how.</p>
            <div className="work-actions">
              <button type="button" className="btn btn-light btn-sm" onClick={() => api.current?.more()}>
                View more
              </button>
            </div>
          </div>
        </div>
      </div>

      {d && (
        <div className={`detail${overlayOn ? ' on' : ''}`} role="dialog" aria-modal="true" aria-label={d.name}>
          <div className="detail-scroll">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="detail-shot" src={d.image} alt={`${d.name} screenshot`} />
            <div className="detail-body wrap">
              <p className="counter">
                {String(detail! + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </p>
              <h2>{d.name}</h2>
              <p className="work-kind">{d.kind}</p>
              <div className="detail-grid">
                <p className="detail-summary">{d.summary}</p>
                <ul className="detail-list">
                  {d.details.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
              <p className="work-stack">{d.stack}</p>
              <div className="actions">
                <a className="btn btn-light" href={d.url} target="_blank" rel="noreferrer">
                  Open the live app
                </a>
                <button type="button" className="btn-text btn-text-light btn-reset" onClick={() => api.current?.close()}>
                  Back to projects
                </button>
              </div>
            </div>
          </div>
          <button type="button" className="btn btn-light btn-sm detail-close" onClick={() => api.current?.close()}>
            Close
          </button>
        </div>
      )}
    </section>
  )
}
