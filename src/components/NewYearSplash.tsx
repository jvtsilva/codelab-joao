'use client'

import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useHoliday } from '@/components/HolidayProvider'

type ShellStyle = 'willow' | 'peony' | 'chrysanthemum' | 'strobe' | 'heart'
type IntroPhase = 'hearts' | 'waiting' | 'normal'

interface Vec2 {
  x: number
  y: number
}

interface SkyRocket {
  x: number
  y: number
  targetX: number
  targetY: number
  vx: number
  vy: number
  style: ShellStyle
  paletteIndex: number
  trail: Vec2[]
}

interface Spark {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  decay: number
  color: string
  coreColor: string
  size: number
  gravity: number
  drag: number
  style: ShellStyle
  phase: number
  trail: Vec2[]
}

interface SmokePuff {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  maxRadius: number
  alpha: number
}

interface Halo {
  x: number
  y: number
  radius: number
  maxRadius: number
  alpha: number
  rgb: string
}

interface Star {
  x: number
  y: number
  size: number
  alpha: number
  phase: number
}

const STORAGE_KEY = 'codelab_newyear_2027_splash_seen'
const DISMISSED_KEY = 'codelab_newyear_2027_splash_dismissed'
const MAX_SPARKS_DESKTOP = 1100
const MAX_SPARKS_MOBILE = 620
const MAX_SMOKE_DESKTOP = 60
const MAX_SMOKE_MOBILE = 32
const HEART_SPACING_DESKTOP_MS = 1100
const NORMAL_DELAY_AFTER_HEARTS_MS = 2000

const PALETTES = [
  { primary: '#f6c453', secondary: '#fde68a', core: '#fffbeb', rgb: '246, 196, 83' },
  { primary: '#60a5fa', secondary: '#bae6fd', core: '#f0f9ff', rgb: '96, 165, 250' },
  { primary: '#eab308', secondary: '#fef08a', core: '#ffffff', rgb: '234, 179, 8' },
  { primary: '#34d399', secondary: '#a7f3d0', core: '#ecfdf5', rgb: '52, 211, 153' },
  { primary: '#f472b6', secondary: '#fbcfe8', core: '#fdf2f8', rgb: '244, 114, 182' },
]

const STYLES: ShellStyle[] = ['willow', 'peony', 'chrysanthemum', 'strobe']

export function NewYearSplash() {
  const { holiday, isNewYear } = useHoliday()
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [cycle, setCycle] = useState(0)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const topButtonRef = useRef<HTMLButtonElement | null>(null)
  const kickerRef = useRef<HTMLParagraphElement | null>(null)
  const titleRef = useRef<HTMLHeadingElement | null>(null)
  const bodyRef = useRef<HTMLParagraphElement | null>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)
  const dismissingRef = useRef(false)

  const rocketsRef = useRef<SkyRocket[]>([])
  const sparksRef = useRef<Spark[]>([])
  const smokeRef = useRef<SmokePuff[]>([])
  const halosRef = useRef<Halo[]>([])
  const starsRef = useRef<Star[]>([])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const allowDevPreview = process.env.NODE_ENV !== 'production'
    const forcePreview =
      allowDevPreview &&
      (params.get('newyear') === '1' || params.get('newyear_splash') === '1')

    const activeNewYear = isNewYear || holiday === 'newyear' || forcePreview
    if (!activeNewYear) {
      setVisible(false)
      return
    }

    const alreadyDismissed = window.sessionStorage.getItem(DISMISSED_KEY) === '1'
    const alreadySeen = window.sessionStorage.getItem(STORAGE_KEY) === '1'
    if ((alreadySeen || alreadyDismissed) && !forcePreview) {
      setVisible(false)
      return
    }

    if (!forcePreview) {
      window.sessionStorage.setItem(STORAGE_KEY, '1')
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    dismissingRef.current = false
    setLeaving(false)
    setCycle((c) => c + 1)
    setVisible(true)
  }, [holiday, isNewYear])

  useLayoutEffect(() => {
    if (!visible) return

    const targets = [
      { el: kickerRef.current, delay: 180, duration: 850, y: 14 },
      { el: titleRef.current, delay: 420, duration: 1250, y: 22 },
      { el: bodyRef.current, delay: 780, duration: 1050, y: 16 },
    ]

    const animations: Animation[] = []
    for (const { el, delay, duration, y } of targets) {
      if (!el) continue
      el.style.opacity = '0'
      const anim = el.animate(
        [
          { opacity: 0, transform: `translateY(${y}px)` },
          { opacity: 1, transform: 'translateY(0px)' },
        ],
        {
          duration,
          delay,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          fill: 'forwards',
        },
      )
      animations.push(anim)
    }

    return () => {
      for (const anim of animations) anim.cancel()
    }
  }, [visible, cycle])

  const closeSplash = (onAfterClose: () => void) => {
    if (dismissingRef.current) return
    dismissingRef.current = true
    window.sessionStorage.setItem(DISMISSED_KEY, '1')
    setLeaving(true)
    window.setTimeout(() => {
      setVisible(false)
      dismissingRef.current = false
      onAfterClose()
    }, 300)
  }

  useEffect(() => {
    if (!visible) return

    topButtonRef.current?.focus({ preventScroll: true })

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeSplash(() => {
          previousFocusRef.current?.focus()
        })
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [visible])

  useEffect(() => {
    if (!visible) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    rocketsRef.current = []
    sparksRef.current = []
    smokeRef.current = []
    halosRef.current = []

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isDesktop = window.innerWidth >= 768
    const isLowPower = !isDesktop || (navigator.hardwareConcurrency ?? 4) <= 4
    const introHeartsCount = isDesktop ? 3 : 1
    const maxSparks = isDesktop ? MAX_SPARKS_DESKTOP : MAX_SPARKS_MOBILE
    const maxSmoke = isDesktop ? MAX_SMOKE_DESKTOP : MAX_SMOKE_MOBILE

    let rafId = 0
    let paused = document.hidden
    let phase: IntroPhase = reducedMotion ? 'normal' : 'hearts'
    let heartsLaunched = 0
    let heartsExploded = 0
    let heartsClearedAt: number | null = null
    let lastHeartLaunchAt = 0
    let lastSalvoAt = 0
    let pendingRightSalvoAt: number | null = null
    let frameCount = 0

    const seedStars = (w: number, h: number) => {
      const count = isDesktop ? 120 : 40
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h * 0.85,
        size: 0.65 + Math.random() * 1.2,
        alpha: 0.18 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const trimSparks = (incoming: number) => {
      const overflow = sparksRef.current.length + incoming - maxSparks
      if (overflow > 0) sparksRef.current.splice(0, overflow)
    }

    const pushSmoke = (x: number, y: number, scale: number) => {
      if (smokeRef.current.length >= maxSmoke) {
        smokeRef.current.shift()
      }
      smokeRef.current.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 18,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.15 - Math.random() * 0.18,
        radius: 18 * scale,
        maxRadius: (102 + Math.random() * 48) * scale,
        alpha: 0.08,
      })
    }

    const explodeShell = (
      x: number,
      y: number,
      paletteIndex?: number,
      style?: ShellStyle,
    ) => {
      const idx = paletteIndex ?? Math.floor(Math.random() * PALETTES.length)
      const palette = PALETTES[idx]
      const shell = style ?? STYLES[Math.floor(Math.random() * STYLES.length)]
      const scale = reducedMotion ? 0.55 : isDesktop ? 1.48 : 0.88

      halosRef.current.push({
        x,
        y,
        radius: 16,
        maxRadius: (shell === 'heart' ? 280 : isDesktop ? 275 : 145) * scale,
        alpha: shell === 'heart' ? 0.54 : 0.42,
        rgb: palette.rgb,
      })

      pushSmoke(x, y, scale)

      if (shell === 'heart') {
        heartsExploded += 1

        const count = Math.round((isDesktop ? 132 : 96) * scale)
        trimSparks(count)
        const heartScale = (isDesktop ? 0.275 : 0.19) * scale

        for (let i = 0; i < count; i++) {
          const t = (Math.PI * 2 * i) / count
          const hx = 16 * Math.pow(Math.sin(t), 3)
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          )

          sparksRef.current.push({
            x,
            y,
            vx: hx * heartScale,
            vy: hy * heartScale,
            alpha: 1,
            decay: 0.0082 + Math.random() * 0.0032,
            color: i % 3 === 0 ? palette.secondary : palette.primary,
            coreColor: palette.core,
            size: (isDesktop ? 2.6 : 2.15) + Math.random() * 0.55,
            gravity: 0.022,
            drag: 0.976,
            style: 'heart',
            phase: Math.random() * Math.PI * 2,
            trail: [],
          })
        }
        return
      }

      const count = Math.round((shell === 'willow' ? 124 : 96) * scale)
      trimSparks(count)

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12
        const speed =
          shell === 'willow'
            ? (2.75 + Math.random() * 3.8) * scale
            : (3.2 + Math.random() * 4.6) * scale

        sparksRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (shell === 'willow' ? 0.45 : 0),
          alpha: 1,
          decay:
            shell === 'willow'
              ? 0.0075 + Math.random() * 0.0032
              : 0.01 + Math.random() * 0.0045,
          color:
            shell === 'willow'
              ? '#f6c453'
              : i % 3 === 0
                ? palette.secondary
                : palette.primary,
          coreColor: palette.core,
          size: shell === 'willow' ? 2.3 : (isDesktop ? 2.75 : 2.2) + Math.random() * 0.65,
          gravity: shell === 'willow' ? 0.105 : 0.056,
          drag: shell === 'willow' ? 0.974 : 0.982,
          style: shell,
          phase: Math.random() * Math.PI * 2,
          trail: [],
        })
      }
    }

    const launchRocket = (
      startX: number,
      targetX: number,
      targetY: number,
      style: ShellStyle,
      paletteIndex: number,
      speed = 7.6,
    ) => {
      const h = Math.max(window.innerHeight, 1)
      rocketsRef.current.push({
        x: startX,
        y: h + 20,
        targetX,
        targetY,
        vx: (targetX - startX) * 0.012,
        vy: -speed,
        style,
        paletteIndex,
        trail: [],
      })
    }

    const launchHeartAtIndex = (index: number, w: number, h: number) => {
      if (!isDesktop || index === 0) {
        launchRocket(w * 0.5, w * 0.5, h * 0.18, 'heart', 4, 8.8)
      } else if (index === 1) {
        launchRocket(w * 0.24, w * 0.24, h * 0.27, 'heart', 0, 7.6)
      } else {
        launchRocket(w * 0.76, w * 0.76, h * 0.27, 'heart', 1, 7.6)
      }
    }

    const launchNormalShell = (w: number, h: number, side?: 'left' | 'right') => {
      if (phase !== 'normal') return
      const paletteIndex = Math.floor(Math.random() * PALETTES.length)
      const style = STYLES[Math.floor(Math.random() * STYLES.length)]
      const chosenSide = side ?? (Math.random() > 0.5 ? 'left' : 'right')

      const startX =
        chosenSide === 'left'
          ? w * (0.08 + Math.random() * 0.2)
          : w * (0.72 + Math.random() * 0.2)
      const targetX =
        chosenSide === 'left'
          ? w * (0.14 + Math.random() * 0.28)
          : w * (0.58 + Math.random() * 0.28)
      const targetY = h * (0.14 + Math.random() * 0.36)

      launchRocket(startX, targetX, targetY, style, paletteIndex, 7.2 + Math.random() * 1.9)
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, isLowPower ? 1.5 : 2)
      const w = Math.max(window.innerWidth, 1)
      const h = Math.max(window.innerHeight, 1)
      canvas.width = Math.floor(w * dpr)
      canvas.height = Math.floor(h * dpr)
      canvas.style.width = `${w}px`
      canvas.style.height = `${h}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seedStars(w, h)
    }

    resize()

    const initialW = Math.max(window.innerWidth, 1)
    const initialH = Math.max(window.innerHeight, 1)
    if (!reducedMotion) {
      heartsLaunched = 1
      lastHeartLaunchAt = performance.now()
      launchHeartAtIndex(0, initialW, initialH)
    } else {
      launchNormalShell(initialW, initialH, 'left')
      launchNormalShell(initialW, initialH, 'right')
    }

    const onVisibilityChange = () => {
      paused = document.hidden
      if (!paused) {
        const now = performance.now()
        lastHeartLaunchAt = now
        lastSalvoAt = now
        rafId = window.requestAnimationFrame(render)
      } else if (rafId) {
        window.cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const render = (now: number) => {
      if (paused) return
      frameCount += 1

      const w = Math.max(window.innerWidth, 1)
      const h = Math.max(window.innerHeight, 1)

      if (phase === 'hearts') {
        const hasHeartRocket = rocketsRef.current.some((r) => r.style === 'heart')

        if (
          isDesktop &&
          heartsLaunched < introHeartsCount &&
          heartsExploded >= heartsLaunched &&
          !hasHeartRocket &&
          now - lastHeartLaunchAt >= HEART_SPACING_DESKTOP_MS
        ) {
          const nextIdx = heartsLaunched
          heartsLaunched += 1
          lastHeartLaunchAt = now
          launchHeartAtIndex(nextIdx, w, h)
        } else if (heartsLaunched >= introHeartsCount && heartsExploded >= introHeartsCount) {
          const hasHeartSparks = sparksRef.current.some((s) => s.style === 'heart')
          if (!hasHeartRocket && !hasHeartSparks) {
            phase = 'waiting'
            heartsClearedAt = now
          }
        }
      } else if (phase === 'waiting') {
        if (heartsClearedAt !== null && now - heartsClearedAt >= NORMAL_DELAY_AFTER_HEARTS_MS) {
          phase = 'normal'
          lastSalvoAt = now - 1220
          if (isDesktop) {
            launchNormalShell(w, h, 'left')
            launchNormalShell(w, h, 'right')
          }
        }
      } else if (phase === 'normal') {
        const salvoInterval = reducedMotion ? 2700 : isDesktop ? 760 : 1550
        if (now - lastSalvoAt >= salvoInterval) {
          lastSalvoAt = now
          launchNormalShell(w, h, 'left')
          if (isDesktop) {
            pendingRightSalvoAt = now + 180
          }
        }
        if (pendingRightSalvoAt !== null && now >= pendingRightSalvoAt) {
          pendingRightSalvoAt = null
          launchNormalShell(w, h, 'right')
        }
      }

      ctx.globalCompositeOperation = 'source-over'
      ctx.fillStyle = 'rgba(4, 7, 15, 0.21)'
      ctx.fillRect(0, 0, w, h)

      for (const st of starsRef.current) {
        const twinkle = 0.5 + 0.5 * Math.sin(frameCount * 0.025 + st.phase)
        ctx.globalAlpha = st.alpha * twinkle
        ctx.fillStyle = '#e2e8f0'
        ctx.beginPath()
        ctx.arc(st.x, st.y, st.size, 0, Math.PI * 2)
        ctx.fill()
      }

      const nextSmoke: SmokePuff[] = []
      for (const sm of smokeRef.current) {
        sm.x += sm.vx
        sm.y += sm.vy
        sm.radius += (sm.maxRadius - sm.radius) * 0.015
        sm.alpha -= 0.0008
        if (sm.alpha <= 0.004) continue
        const grad = ctx.createRadialGradient(sm.x, sm.y, 0, sm.x, sm.y, sm.radius)
        grad.addColorStop(0, `rgba(148, 163, 184, ${sm.alpha})`)
        grad.addColorStop(1, 'rgba(15, 23, 42, 0)')
        ctx.globalAlpha = 1
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(sm.x, sm.y, sm.radius, 0, Math.PI * 2)
        ctx.fill()
        nextSmoke.push(sm)
      }
      smokeRef.current = nextSmoke

      const nextHalos: Halo[] = []
      for (const hl of halosRef.current) {
        hl.radius += (hl.maxRadius - hl.radius) * 0.09
        hl.alpha -= 0.015
        if (hl.alpha <= 0.01) continue
        const grad = ctx.createRadialGradient(hl.x, hl.y, 0, hl.x, hl.y, hl.radius)
        grad.addColorStop(0, `rgba(255, 251, 235, ${hl.alpha * 0.38})`)
        grad.addColorStop(0.42, `rgba(${hl.rgb}, ${hl.alpha * 0.22})`)
        grad.addColorStop(1, `rgba(${hl.rgb}, 0)`)
        ctx.globalAlpha = 1
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(hl.x, hl.y, hl.radius, 0, Math.PI * 2)
        ctx.fill()
        nextHalos.push(hl)
      }
      halosRef.current = nextHalos

      ctx.globalCompositeOperation = 'lighter'
      ctx.lineCap = 'round'

      const nextRockets: SkyRocket[] = []
      for (const r of rocketsRef.current) {
        r.trail.push({ x: r.x, y: r.y })
        if (r.trail.length > 11) r.trail.shift()

        r.x += (r.targetX - r.x) * 0.04 + r.vx
        r.y += r.vy
        r.vy *= 0.986

        const palette = PALETTES[r.paletteIndex]
        for (let i = 1; i < r.trail.length; i++) {
          const ratio = i / r.trail.length
          ctx.strokeStyle = palette.primary
          ctx.lineWidth = Math.max(0.7, ratio * 2.3)
          ctx.globalAlpha = ratio * 0.65
          ctx.beginPath()
          ctx.moveTo(r.trail[i - 1].x, r.trail[i - 1].y)
          ctx.lineTo(r.trail[i].x, r.trail[i].y)
          ctx.stroke()
        }

        ctx.globalAlpha = 1
        ctx.fillStyle = palette.core
        ctx.beginPath()
        ctx.arc(r.x, r.y, 2.6, 0, Math.PI * 2)
        ctx.fill()

        if (r.y <= r.targetY || r.vy >= -1.2) {
          explodeShell(r.x, r.y, r.paletteIndex, r.style)
        } else {
          nextRockets.push(r)
        }
      }
      rocketsRef.current = nextRockets

      const nextSparks: Spark[] = []
      for (const s of sparksRef.current) {
        s.trail.push({ x: s.x, y: s.y })
        const maxTrail = s.style === 'willow' ? 12 : s.style === 'heart' ? 6 : 8
        if (s.trail.length > maxTrail) s.trail.shift()

        s.x += s.vx
        s.y += s.vy
        s.vy += s.gravity
        s.vx *= s.drag
        s.vy *= s.drag
        s.alpha -= s.decay
        if (s.alpha <= 0.02) continue

        const strobe =
          s.style === 'strobe'
            ? Math.sin(frameCount * 0.9 + s.phase) > 0.1
              ? 1
              : 0.25
            : 1

        if (s.trail.length > 1) {
          for (let i = 1; i < s.trail.length; i++) {
            const ratio = i / s.trail.length
            ctx.strokeStyle = s.color
            ctx.lineWidth = Math.max(0.7, s.size * ratio * 0.85)
            ctx.globalAlpha = s.alpha * ratio * 0.62 * strobe
            ctx.beginPath()
            ctx.moveTo(s.trail[i - 1].x, s.trail[i - 1].y)
            ctx.lineTo(s.trail[i].x, s.trail[i].y)
            ctx.stroke()
          }
        }

        ctx.globalAlpha = Math.max(0, Math.min(1, s.alpha * strobe))
        ctx.fillStyle = s.alpha > 0.65 ? s.coreColor : s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size * (0.58 + s.alpha * 0.45), 0, Math.PI * 2)
        ctx.fill()
        nextSparks.push(s)
      }
      sparksRef.current = nextSparks

      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      rafId = window.requestAnimationFrame(render)
    }

    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibilityChange)

    if (!paused) {
      rafId = window.requestAnimationFrame(render)
    }

    return () => {
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [visible])

  if (!visible) return null

  const goHome = () => {
    closeSplash(() => {
      if (window.location.pathname !== '/') {
        window.location.assign('/')
      } else {
        const url = new URL(window.location.href)
        url.searchParams.delete('newyear')
        url.searchParams.delete('newyear_splash')
        window.history.replaceState({}, '', url.pathname + url.search)
        window.scrollTo({ top: 0, behavior: 'smooth' })
        previousFocusRef.current?.focus()
      }
    })
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Feliz 2027"
      className={`fixed inset-0 z-[9999] flex h-dvh w-dvw flex-col items-center justify-center overflow-hidden bg-[#04070f] px-4 text-center transition-opacity duration-300 sm:px-6 ${
        leaving ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-dvh w-dvw"
      />

      <div className="fixed right-3 top-3 z-20 flex items-center gap-2 sm:right-4 sm:top-4">
        <button
          ref={topButtonRef}
          type="button"
          onClick={goHome}
          className="cursor-pointer rounded-full border border-amber-200/35 bg-[#060c18]/80 px-3.5 py-1.5 font-mono text-[10px] font-medium text-amber-100 shadow-[0_0_24px_rgba(246,196,83,0.16)] backdrop-blur-md transition hover:border-amber-200/60 hover:bg-amber-200/15 sm:px-4 sm:text-[11px]"
        >
          Ir para página inicial →
        </button>
      </div>

      <div className="relative z-10 max-w-[min(92vw,42rem)] space-y-2.5 px-3 sm:space-y-3 sm:px-4">
        <p
          ref={kickerRef}
          style={{ opacity: 0 }}
          className="font-mono text-[11px] uppercase tracking-[0.28em] text-amber-200/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-xs sm:tracking-[0.36em]"
        >
          codelab joão · 2027
        </p>

        <h2
          ref={titleRef}
          style={{ opacity: 0 }}
          className="text-[clamp(2.5rem,9vw,4.5rem)] font-extrabold leading-none tracking-tight text-white drop-shadow-[0_6px_36px_rgba(246,196,83,0.45)]"
        >
          FELIZ{' '}
          <span className="bg-gradient-to-r from-amber-100 via-amber-300 to-sky-300 bg-clip-text text-transparent">
            2027
          </span>
          !
        </h2>

        <p
          ref={bodyRef}
          style={{ opacity: 0 }}
          className="mx-auto max-w-lg text-[clamp(0.85rem,3vw,1rem)] text-slate-100/90 drop-shadow-[0_2px_14px_rgba(0,0,0,0.85)]"
        >
          Que venha um novo ciclo de projetos, código e conquistas.
        </p>
      </div>
    </div>
  )
}
