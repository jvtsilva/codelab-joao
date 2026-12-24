'use client'

import { useEffect, useState } from 'react'
import { useHoliday } from '@/components/HolidayProvider'

const BULB_PALETTE = [
  { fill: '#ef4444', glow: 'rgba(239, 68, 68, 0.9)' },
  { fill: '#22c55e', glow: 'rgba(34, 197, 94, 0.9)' },
  { fill: '#facc15', glow: 'rgba(250, 204, 21, 0.95)' },
  { fill: '#f97316', glow: 'rgba(249, 115, 22, 0.9)' },
]

function getGarlandPoint(x: number, span = 120, viewBoxHeight = 42) {
  const segIndex = Math.floor(x / span)
  const x0 = segIndex * span
  const u = Math.min(1, Math.max(0, (x - x0) / span))
  const y = 5 + 34 * u * (1 - u)

  const dyDu = 34 * (1 - 2 * u)
  const angle = (Math.atan2(dyDu, span) * 180) / Math.PI

  return {
    x,
    y,
    yPct: (y / viewBoxHeight) * 100,
    angle,
  }
}

export function ChristmasTreeAccent({ className = '' }: { className?: string }) {
  const { isChristmas } = useHoliday()

  if (!isChristmas) return null

  return (
    <svg
      width="30"
      height="36"
      viewBox="0 0 48 58"
      fill="none"
      aria-hidden="true"
      className={`drop-shadow-[0_2px_6px_rgba(250,204,21,0.35)] ${className}`}
    >
      <path
        d="M24 2 L27.2 9 L34.5 9.8 L28.8 14.6 L30.6 21.8 L24 18 L17.4 21.8 L19.2 14.6 L13.5 9.8 L20.8 9 Z"
        fill="#facc15"
        stroke="#854d0e"
        strokeWidth="0.9"
      />
      <path
        d="M24 17 L8 35 H40 Z"
        fill="#15803d"
        stroke="#fef08a"
        strokeWidth="1"
      />
      <path
        d="M24 26 L5 46 H43 Z"
        fill="#166534"
        stroke="#fef08a"
        strokeWidth="1"
      />
      <rect x="20" y="46" width="8" height="8" rx="1.5" fill="#78350f" />
      <circle
        cx="18"
        cy="32"
        r="2.6"
        fill="#ef4444"
        className="christmas-bulb-anim"
      />
      <circle
        cx="30"
        cy="34"
        r="2.6"
        fill="#fde047"
        className="christmas-bulb-anim"
        style={{ animationDelay: '0.3s' }}
      />
      <circle
        cx="15"
        cy="43"
        r="2.6"
        fill="#fde047"
        className="christmas-bulb-anim"
        style={{ animationDelay: '0.6s' }}
      />
      <circle
        cx="33"
        cy="43"
        r="2.6"
        fill="#ef4444"
        className="christmas-bulb-anim"
        style={{ animationDelay: '0.9s' }}
      />
    </svg>
  )
}

export function ChristmasGarland() {
  const { isChristmas } = useHoliday()
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  if (!isChristmas) return null

  const span = 120
  const viewBoxHeight = 42
  const segments = isMobile ? 5 : 10
  const width = segments * span
  const count = isMobile ? 12 : 24

  const cordSegments = Array.from({ length: segments }, (_, i) => {
    const x0 = i * span
    const xMid = x0 + span / 2
    const xEnd = x0 + span
    return `Q ${xMid} 22, ${xEnd} 5`
  }).join(' ')

  const bulbs = Array.from({ length: count }, (_, i) => {
    const t = count > 1 ? i / (count - 1) : 0.5
    const x = 18 + t * (width - 36)
    const pt = getGarlandPoint(x, span, viewBoxHeight)
    const palette = BULB_PALETTE[i % BULB_PALETTE.length]

    return {
      ...pt,
      xPct: (x / width) * 100,
      fill: palette.fill,
      glow: palette.glow,
      delay: `${(i % 6) * 0.22}s`,
    }
  })

  const leftX = 18
  const rightX = width - 18
  const bows = [
    {
      ...getGarlandPoint(leftX, span, viewBoxHeight),
      xPct: (leftX / width) * 100,
    },
    {
      ...getGarlandPoint(rightX, span, viewBoxHeight),
      xPct: (rightX / width) * 100,
    },
  ]

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative z-30 -mt-[2px] h-9 w-full overflow-x-clip sm:h-10"
    >
      <svg
        viewBox={`0 0 ${width} ${viewBoxHeight}`}
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full"
      >
        <path
          d={`M 0 5 ${cordSegments}`}
          stroke="#14532d"
          strokeWidth="2.8"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={`M 0 5 ${cordSegments}`}
          stroke="#fde047"
          strokeWidth="1"
          strokeDasharray="6 10"
          strokeOpacity="0.8"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      <div className="pointer-events-none absolute inset-0">
        {bulbs.map((b, idx) => (
          <div
            key={idx}
            style={{
              left: `${b.xPct}%`,
              top: `${b.yPct}%`,
              transform: `translate(-50%, -2px) rotate(${b.angle * 0.3}deg) scale(${isMobile ? 1.05 : 1})`,
            }}
            className="absolute origin-top"
          >
            <svg
              width="14"
              height="22"
              viewBox="-7 -3 14 23"
              fill="none"
              className="overflow-visible"
            >
              <circle
                cx="0"
                cy="12"
                r="7.5"
                fill={b.fill}
                fillOpacity="0.16"
                className="christmas-bulb-anim dark:fill-opacity-25"
                style={{ animationDelay: b.delay }}
              />
              <circle
                cx="0"
                cy="0"
                r="2.6"
                fill="#14532d"
                stroke="#fef08a"
                strokeWidth="0.6"
              />
              <rect
                x="-3"
                y="0.5"
                width="6"
                height="4.4"
                rx="1"
                fill="#eab308"
                stroke="#713f12"
                strokeWidth="0.7"
              />
              <path
                d="M0 4.5 C 5 7.5, 5.8 14.5, 0 18.5 C -5.8 14.5, -5 7.5, 0 4.5 Z"
                fill={b.fill}
                stroke="#fef08a"
                strokeWidth="0.8"
                className="christmas-bulb-anim"
                style={{ animationDelay: b.delay }}
              />
              <ellipse
                cx="-1.6"
                cy="10"
                rx="1.3"
                ry="2.5"
                fill="#ffffff"
                fillOpacity="0.9"
                className="christmas-bulb-anim"
                style={{ animationDelay: b.delay }}
              />
            </svg>
          </div>
        ))}

        {bows.map((bow, i) => (
          <div
            key={i}
            style={{
              left: `${bow.xPct}%`,
              top: `${bow.yPct}%`,
              transform: `translate(-50%, -4px) scale(${isMobile ? 1.05 : 1})`,
            }}
            className="absolute origin-center"
          >
            <svg
              width="24"
              height="16"
              viewBox="-12 -5 24 16"
              fill="none"
              className="overflow-visible"
            >
              <path
                d="M-8 -3 L0 2 L-7 8 Z"
                fill="#dc2626"
                stroke="#fef08a"
                strokeWidth="0.7"
              />
              <path
                d="M8 -3 L0 2 L7 8 Z"
                fill="#dc2626"
                stroke="#fef08a"
                strokeWidth="0.7"
              />
              <circle
                cx="0"
                cy="2"
                r="3.4"
                fill="#facc15"
                stroke="#713f12"
                strokeWidth="0.8"
              />
            </svg>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ChristmasFooterSleigh() {
  const { isChristmas } = useHoliday()

  if (!isChristmas) return null

  return (
    <div
      aria-hidden="true"
      className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-amber-400/35 pt-2"
    >
      <div className="flex items-center gap-2">
        <ChristmasTreeAccent className="shrink-0" />
        <svg width="96" height="24" viewBox="0 0 120 30" fill="none">
          <path d="M2 3 H118" stroke="#14532d" strokeWidth="1.6" />
          <circle
            cx="16"
            cy="14"
            r="5.2"
            fill="#dc2626"
            className="christmas-bulb-anim"
          />
          <circle
            cx="38"
            cy="16"
            r="5.2"
            fill="#facc15"
            className="christmas-bulb-anim"
            style={{ animationDelay: '0.25s' }}
          />
          <circle
            cx="60"
            cy="14"
            r="5.2"
            fill="#22c55e"
            className="christmas-bulb-anim"
            style={{ animationDelay: '0.5s' }}
          />
          <circle
            cx="82"
            cy="16"
            r="5.2"
            fill="#ef4444"
            className="christmas-bulb-anim"
            style={{ animationDelay: '0.75s' }}
          />
          <path d="M100 6 L109 13 L100 20 L104.5 13 Z" fill="#facc15" />
        </svg>
        <span className="hidden font-mono text-[10px] font-medium text-amber-500 dark:text-amber-200/85 sm:inline">
          feliz natal
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 rounded-full border border-amber-400/50 bg-[#12221b] px-2.5 py-0.5 shadow-sm">
        <svg width="74" height="20" viewBox="0 0 112 36" fill="none">
          <path
            d="M52 20 L78 18"
            stroke="#fef08a"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
          <path
            d="M84 26 L96 24 L103 19 M87 26 L85 32 M94 25 L96 32"
            stroke="#facc15"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <ellipse cx="91" cy="22" rx="7" ry="4.2" fill="#92400e" />
          <circle cx="99" cy="17" r="3.2" fill="#b45309" />
          <circle cx="102.2" cy="17.2" r="1.6" fill="#dc2626" />
          <path
            d="M8 30 H48 C53 30 56 26 57 21 L51 22 L47 26 H14 C11 26 10 24 10 21"
            stroke="#facc15"
            strokeWidth="2.7"
            strokeLinecap="round"
          />
          <rect x="14" y="18" width="8" height="8" rx="1.2" fill="#16a34a" />
          <circle cx="38" cy="20" r="6.4" fill="#dc2626" />
          <circle cx="39" cy="11.5" r="4" fill="#ffffff" />
          <path d="M34.5 10.5 L40 4.5 L45 10.5 Z" fill="#dc2626" />
        </svg>
      </div>
    </div>
  )
}

export function ChristmasScene() {
  return null
}
