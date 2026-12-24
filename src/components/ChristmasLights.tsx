'use client'

import { useEffect, useState } from 'react'
import { isChristmasActive } from '@/lib/holiday'

const BULB_COUNT = 22

export function ChristmasLights() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const sync = () => setActive(isChristmasActive())
    sync()

    const observer = new MutationObserver(sync)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-holiday'],
    })

    return () => observer.disconnect()
  }, [])

  if (!active) return null

  return (
    <div
      className="christmas-lights w-full bg-[var(--bg-elevated)]/95"
      aria-hidden="true"
    >
      {Array.from({ length: BULB_COUNT }, (_, idx) => (
        <span key={idx} className="christmas-bulb" />
      ))}
    </div>
  )
}
