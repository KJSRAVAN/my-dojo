import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const IS_MOBILE_VIEW = () =>
  typeof window !== 'undefined' && window.innerWidth < 768

interface RealPetal {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  depth: number
  speedY: number
  speedX: number
  angle: number
  spin: number
  flipPhase: number
  flipSpeed: number
  swayOffset: number
  swayAmp: number
  alpha: number
}

function createPetalTexture(): HTMLCanvasElement {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) return canvas

  ctx.translate(size / 2, size / 2)
  ctx.beginPath()
  ctx.moveTo(0, -24)
  ctx.bezierCurveTo(18, -18, 22, 6, 4, 24)
  ctx.quadraticCurveTo(0, 19, -4, 24)
  ctx.bezierCurveTo(-22, 6, -18, -18, 0, -24)
  const g = ctx.createRadialGradient(0, 6, 2, 0, 0, 26)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.75, 'rgba(255,235,230,0.92)')
  g.addColorStop(1, 'rgba(255,215,210,0.3)')
  ctx.fillStyle = g
  ctx.fill()
  return canvas
}

function createPetals2D(width: number, height: number): RealPetal[] {
  const count = width < 768 ? 22 : 52
  return Array.from({ length: count }, (_, i) => {
    const depth = 0.45 + Math.random() * 0.85
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: 0,
      vy: 0,
      size: (5 + Math.random() * 6) * depth,
      depth,
      speedY: (0.42 + Math.random() * 0.55) * depth,
      speedX: (-0.28 - Math.random() * 0.35) * depth,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.024,
      flipPhase: Math.random() * Math.PI * 2,
      flipSpeed: 0.018 + Math.random() * 0.024,
      swayOffset: i * 0.9,
      swayAmp: 0.4 + Math.random() * 0.85,
      alpha: Math.min(0.82, 0.28 + depth * 0.38),
    }
  })
}

function lerpChannel(a: number, b: number, t: number): number {
  return Math.round(a + (b - a) * t)
}

function getPetalColors(progress: number): [string, string] {
  if (progress < 0.45) {
    const t = progress / 0.45
    const c1 = `rgb(${lerpChannel(224, 182, t)}, ${lerpChannel(176, 138, t)}, ${lerpChannel(92, 113, t)})`
    const c2 = `rgb(${lerpChannel(196, 150, t)}, ${lerpChannel(142, 106, t)}, ${lerpChannel(62, 86, t)})`
    return [c1, c2]
  }
  const t = (progress - 0.45) / 0.55
  const c1 = `rgb(${lerpChannel(182, 198, t)}, ${lerpChannel(138, 48, t)}, ${lerpChannel(113, 62, t)})`
  const c2 = `rgb(${lerpChannel(150, 156, t)}, ${lerpChannel(106, 24, t)}, ${lerpChannel(86, 38, t)})`
  return [c1, c2]
}

function drawRealisticPetal(
  ctx: CanvasRenderingContext2D,
  p: RealPetal,
  lightColor: string,
  tipColor: string,
) {
  const wobbleX = Math.max(0.28, Math.abs(Math.cos(p.flipPhase)))
  ctx.save()
  ctx.translate(p.x, p.y)
  ctx.rotate(p.angle)
  ctx.scale(wobbleX, 1)
  ctx.globalAlpha = p.alpha

  const grad = ctx.createLinearGradient(0, -p.size, 0, p.size)
  grad.addColorStop(0, lightColor)
  grad.addColorStop(1, tipColor)
  ctx.fillStyle = grad

  ctx.beginPath()
  ctx.moveTo(0, -p.size)
  ctx.bezierCurveTo(
    p.size * 0.95,
    -p.size * 0.55,
    p.size * 0.9,
    p.size * 0.5,
    p.size * 0.14,
    p.size,
  )
  ctx.quadraticCurveTo(0, p.size * 0.78, -p.size * 0.14, p.size)
  ctx.bezierCurveTo(
    -p.size * 0.9,
    p.size * 0.5,
    -p.size * 0.95,
    -p.size * 0.55,
    0,
    -p.size,
  )
  ctx.fill()
  ctx.restore()
}

export function AtmosphereCanvas() {
  const webglRef = useRef<HTMLCanvasElement>(null)
  const inkRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const inkCanvas = inkRef.current
    const webglCanvas = webglRef.current
    if (!inkCanvas || !webglCanvas) return

    let scrollProgress = 0
    let targetMouseX = 0
    let targetMouseY = 0
    let smoothMouseX = 0
    let smoothMouseY = 0
    let pointerClientX = -999
    let pointerClientY = -999
    let rafId = 0

    const updateScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      )
      scrollProgress = Math.min(Math.max(window.scrollY / max, 0), 1)
    }

    const handlePointerMove = (e: PointerEvent) => {
      pointerClientX = e.clientX
      pointerClientY = e.clientY
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2
    }

    const inkCtx = inkCanvas.getContext('2d')
    let petals2D = createPetals2D(window.innerWidth, window.innerHeight)

    const resizeInk = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      inkCanvas.width = Math.floor(window.innerWidth * dpr)
      inkCanvas.height = Math.floor(window.innerHeight * dpr)
      if (inkCtx) inkCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw2D = (time: number, step: boolean) => {
      if (!inkCtx) return
      const w = window.innerWidth
      const h = window.innerHeight
      inkCtx.clearRect(0, 0, w, h)

      const [lightColor, tipColor] = getPetalColors(scrollProgress)
      const boundaryWave = Math.pow(
        Math.abs(Math.sin(scrollProgress * Math.PI * 5)),
        6,
      )
      const pace = 1 + Math.pow(scrollProgress, 1.5) * 2.4 + boundaryWave * 0.35
      const windPush = 1 + scrollProgress * 1.6 + boundaryWave * 0.35
      const scaleBoost = 1 + boundaryWave * 0.14

      for (const p of petals2D) {
        if (step) {
          const dx = p.x - pointerClientX
          const dy = p.y - pointerClientY
          const dist = Math.hypot(dx, dy)
          if (dist < 130 && dist > 1) {
            const push = ((130 - dist) / 130) * 1.6
            p.vx += (dx / dist) * push
            p.vy += (dy / dist) * push - 0.25
          }

          p.vx *= 0.94
          p.vy *= 0.94

          p.y += p.speedY * pace + p.vy
          p.x +=
            p.speedX * windPush +
            p.vx +
            Math.sin(time * 0.001 + p.swayOffset) *
              p.swayAmp *
              (0.55 + scrollProgress * 0.8)
          p.angle += p.spin * pace
          p.flipPhase += p.flipSpeed * pace

          if (p.y > h + 24) {
            p.y = -24
            p.x = Math.random() * w * 1.2
            p.vx = 0
            p.vy = 0
          }
          if (p.x < -28) {
            p.x = w + 24
            p.vx = 0
            p.vy = 0
          }
        }
        drawRealisticPetal(
          inkCtx,
          { ...p, size: p.size * scaleBoost, alpha: Math.min(0.9, p.alpha + boundaryWave * 0.25) },
          lightColor,
          tipColor,
        )
      }
    }

    let renderer: THREE.WebGLRenderer | null = null
    let geometry: THREE.BufferGeometry | null = null
    let material: THREE.PointsMaterial | null = null
    let texture: THREE.CanvasTexture | null = null
    let scene: THREE.Scene | null = null
    let camera: THREE.PerspectiveCamera | null = null
    let points: THREE.Points | null = null
    let fallSpeeds: Float32Array | null = null
    let driftSpeeds: Float32Array | null = null

    const calmBlossom = new THREE.Color('#cfa355')
    const midAsh = new THREE.Color('#b68a71')
    const lateCrimson = new THREE.Color('#b32034')

    try {
      renderer = new THREE.WebGLRenderer({
        canvas: webglCanvas,
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      })
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
      renderer.setSize(window.innerWidth, window.innerHeight, false)

      scene = new THREE.Scene()
      camera = new THREE.PerspectiveCamera(
        50,
        window.innerWidth / window.innerHeight,
        0.1,
        100,
      )
      camera.position.z = 8

      const count3D = IS_MOBILE_VIEW() ? 18 : 48
      const positions = new Float32Array(count3D * 3)
      fallSpeeds = new Float32Array(count3D)
      driftSpeeds = new Float32Array(count3D)
      for (let i = 0; i < count3D; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 18
        positions[i * 3 + 1] = (Math.random() - 0.5) * 12
        positions[i * 3 + 2] = (Math.random() - 0.5) * 4
        fallSpeeds[i] = 0.008 + Math.random() * 0.014
        driftSpeeds[i] = 0.005 + Math.random() * 0.009
      }

      geometry = new THREE.BufferGeometry()
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

      texture = new THREE.CanvasTexture(createPetalTexture())
      material = new THREE.PointsMaterial({
        map: texture,
        color: calmBlossom,
        size: 0.28,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      })

      points = new THREE.Points(geometry, material)
      scene.add(points)
    } catch {
      renderer = null
    }

    const handleResize = () => {
      resizeInk()
      petals2D = createPetals2D(window.innerWidth, window.innerHeight)
      if (renderer && camera) {
        camera.aspect = window.innerWidth / window.innerHeight
        camera.updateProjectionMatrix()
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
        renderer.setSize(window.innerWidth, window.innerHeight, false)
      }
      draw2D(performance.now(), false)
    }

    updateScroll()
    resizeInk()
    draw2D(performance.now(), false)

    window.addEventListener('scroll', updateScroll, { passive: true })
    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    const animate = (time: number) => {
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.025
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.025

      draw2D(time, !prefersReduced)

      if (
        renderer &&
        scene &&
        camera &&
        points &&
        geometry &&
        material &&
        fallSpeeds &&
        driftSpeeds
      ) {
        const attr = geometry.getAttribute('position') as THREE.BufferAttribute
        const arr = attr.array as Float32Array
        const pace = prefersReduced ? 0 : 1 + Math.pow(scrollProgress, 1.5) * 3.2
        const wind = prefersReduced ? 0 : 1 + scrollProgress * 2.3

        const count3D = fallSpeeds.length
        for (let i = 0; i < count3D; i++) {
          const xIdx = i * 3
          const yIdx = xIdx + 1
          arr[yIdx] -= fallSpeeds[i] * pace
          arr[xIdx] -=
            driftSpeeds[i] * wind + Math.sin(time * 0.0008 + i) * 0.0025 * pace
          if (arr[yIdx] < -6.5) {
            arr[yIdx] = 6.5
            arr[xIdx] = (Math.random() - 0.3) * 18
          }
          if (arr[xIdx] < -9.5) arr[xIdx] = 9.5
        }
        attr.needsUpdate = true

        if (scrollProgress < 0.45) {
          material.color
            .copy(calmBlossom)
            .lerp(midAsh, scrollProgress / 0.45)
        } else {
          material.color
            .copy(midAsh)
            .lerp(lateCrimson, (scrollProgress - 0.45) / 0.55)
        }

        points.rotation.y = smoothMouseX * 0.06
        points.rotation.x = smoothMouseY * 0.035
        renderer.render(scene, camera)
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(animate)
      }
    }

    if (prefersReduced) {
      animate(performance.now())
    } else {
      rafId = window.requestAnimationFrame(animate)
    }

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', updateScroll)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      geometry?.dispose()
      material?.dispose()
      texture?.dispose()
      renderer?.dispose()
    }
  }, [])

  return (
    <div className="atmosphere" aria-hidden="true">
      <canvas ref={webglRef} className="atmosphere__webgl" />
      <canvas ref={inkRef} className="atmosphere__ink" />
    </div>
  )
}
