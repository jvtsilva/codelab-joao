'use client'

import { useEffect, useState } from 'react'
import { isChristmasActive } from '@/lib/holiday'

const BULB_COLORS = ['#ef4444', '#22c55e', '#fbbf24', '#38bdf8', '#f97316']

const SNOWFLAKES = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  left: `${(i * 29 + 7) % 100}%`,
  size: 4 + (i % 4) * 2,
  opacity: 0.35 + (i % 5) * 0.14,
  duration: 7 + (i % 6) * 2.1,
  delay: -((i * 1.37) % 10),
  drift: i % 2 === 0 ? 28 : -28,
}))

export function ChristmasOverlay() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const sync = () => setActive(isChristmasActive())
    sync()

    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-holiday'],
    })

    window.addEventListener('storage', sync)
    return () => {
      observer.disconnect()
      window.removeEventListener('storage', sync)
    }
  }, [])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 select-none overflow-hidden"
    >
      {/* Fio de pisca-pisca */}
      <div className="relative flex h-7 w-full items-start justify-between px-2">
        <svg
          className="absolute inset-x-0 top-0 h-4 w-full text-[var(--fg-muted)]/50"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 4 Q 50 24, 100 4 T 200 4 T 300 4 T 400 4 T 500 4 T 600 4 T 700 4 T 800 4 T 900 4 T 1000 4 T 1100 4 T 1200 4"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>

        {Array.from({ length: 24 }, (_, i) => {
          const color = BULB_COLORS[i % BULB_COLORS.length]
          return (
            <span
              key={i}
              className="christmas-bulb-anim mt-1.5 h-3.5 w-2.5 rounded-full"
              style={{
                backgroundColor: color,
                boxShadow: `0 0 10px ${color}`,
                animationDelay: `${(i % 5) * 0.28}s`,
              }}
            />
          )
        })}
      </div>

      {/* Papai Noel animado */}
      <div className="christmas-santa-track relative h-11 w-full">
        <div className="christmas-santa-runner absolute top-0 flex items-center gap-1.5">
          <svg
            width="58"
            height="36"
            viewBox="0 0 64 40"
            fill="none"
            className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
          >
            <path
              d="M6 31 H46 C51 31 54 27 55 22 L49 23 L45 27 H12 C9 27 8 25 8 22"
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M11 27 C9 19 15 14 21 16 C25 17 26 22 25 27 Z"
              fill="#16a34a"
            />
            <circle cx="34" cy="21" r="7" fill="#dc2626" />
            <rect x="28" y="21" width="12" height="2.5" fill="#111827" />
            <circle cx="35" cy="12" r="4.2" fill="#fde68a" />
            <path d="M31 13.5 C32 18 38 18 39 13.5 Z" fill="#ffffff" />
            <path d="M30 10.5 L36 4 L41 10.5 Z" fill="#ef4444" />
            <circle cx="41.5" cy="10.5" r="2" fill="#ffffff" />
          </svg>
          <span className="rounded-full bg-[#dc2626]/90 px-2 py-0.5 font-mono text-[10px] font-bold text-white shadow">
            ho ho ho
          </span>
        </div>
      </div>

      {/* Flocos de neve caindo */}
      {SNOWFLAKES.map((flake) => (
        <span
          key={flake.id}
          className="christmas-flake"
          style={
            {
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              '--flake-drift': `${flake.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  )
}
