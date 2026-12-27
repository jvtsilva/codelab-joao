'use client'

import { useEffect, useRef, useState } from 'react'
import { useHoliday } from '@/components/HolidayProvider'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  alpha: number
  color: string
}

export function NewYearHeaderBadge() {
  const { isNewYear } = useHoliday()

  if (!isNewYear) return null

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/60 bg-amber-400/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300 shadow-[0_0_16px_rgba(250,204,21,0.2)]">
      <span className="newyear-spark-anim h-1.5 w-1.5 rounded-full bg-amber-300" />
      Feliz 2027 · Ano Novo
    </span>
  )
}

export function NewYearFireworksCanvas() {
  const { isNewYear } = useHoliday()
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [splashOpen, setSplashOpen] = useState(false)

  useEffect(() => {
    if (!isNewYear) {
      setSplashOpen(false)
      return
    }

    const checkSplash = () => {
      const dialog = document.querySelector(
        '[role="dialog"][aria-label="Feliz 2027"]',
      )
      setSplashOpen(Boolean(dialog))
    }

    checkSplash()

    const observer = new MutationObserver(checkSplash)
    observer.observe(document.body, { childList: true, subtree: true })

    return () => observer.disconnect()
  }, [isNewYear])

  useEffect(() => {
    if (!isNewYear || splashOpen) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = 0
    let paused = document.hidden
    let particles: Particle[] = []
    const colors = ['#facc15', '#fde047', '#38bdf8', '#f8fafc']

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(window.innerWidth * dpr)
      canvas.height = Math.floor(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const spawnBurst = () => {
      if (paused) return
      const w = window.innerWidth
      const h = window.innerHeight
      const originX = w * (0.15 + Math.random() * 0.7)
      const originY = h * (0.14 + Math.random() * 0.28)
      const color = colors[Math.floor(Math.random() * colors.length)]

      for (let i = 0; i < 18; i++) {
        const angle = (Math.PI * 2 * i) / 18
        const speed = 1.2 + Math.random() * 2.4
        particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.85,
          color,
        })
      }
    }

    const onVisibilityChange = () => {
      paused = document.hidden
      if (!paused) {
        animationFrameId = window.requestAnimationFrame(tick)
      } else if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId)
        animationFrameId = 0
      }
    }

    resize()
    spawnBurst()
    const burstInterval = window.setInterval(spawnBurst, 2600)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibilityChange)

    const tick = () => {
      if (paused) return
      const w = window.innerWidth
      const h = window.innerHeight
      ctx.clearRect(0, 0, w, h)

      particles = particles
        .map((p) => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy + 0.03,
          vx: p.vx * 0.985,
          vy: p.vy * 0.985,
          alpha: p.alpha - 0.014,
        }))
        .filter((p) => p.alpha > 0.02)

      for (const p of particles) {
        ctx.globalAlpha = p.alpha * 0.65
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(p.x, p.y, 2, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.globalAlpha = 1
      animationFrameId = window.requestAnimationFrame(tick)
    }

    if (!paused) {
      animationFrameId = window.requestAnimationFrame(tick)
    }

    return () => {
      window.clearInterval(burstInterval)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId)
    }
  }, [isNewYear, splashOpen])

  if (!isNewYear || splashOpen) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-55"
    />
  )
}

export function NewYearFooterBanner() {
  const { isNewYear } = useHoliday()

  if (!isNewYear) return null

  return (
    <div
      aria-hidden="true"
      className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-amber-400/40 pt-2 font-mono text-[11px]"
    >
      <span className="font-semibold text-amber-300">
        ✦ Feliz 2027 — Ano Novo com lógica em JS do zero
      </span>
      <span className="text-[var(--fg-muted)]">
        codelab joão · virada de temporada
      </span>
    </div>
  )
}
