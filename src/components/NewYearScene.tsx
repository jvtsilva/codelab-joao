'use client'

import { useEffect, useState } from 'react'
import { useHoliday } from '@/components/HolidayProvider'

const TARGET_MS = Date.parse('2027-01-01T00:00:00-03:00')

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

const INITIAL_TIME_LEFT: TimeLeft = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  done: false,
}

function getTimeLeft(nowMs: number): TimeLeft {
  const diff = TARGET_MS - nowMs
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true }
  }

  const totalSeconds = Math.floor(diff / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60

  return { days, hours, minutes, seconds, done: false }
}

function pad(n: number): string {
  return String(n).padStart(2, '0')
}

export function NewYearCountdown() {
  const { isNewYear } = useHoliday()
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(INITIAL_TIME_LEFT)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    if (!isNewYear) {
      setMounted(false)
      return
    }

    setMounted(true)
    setTimeLeft(getTimeLeft(Date.now()))

    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft(Date.now()))
    }, 1000)

    return () => window.clearInterval(id)
  }, [isNewYear])

  if (!isNewYear || !mounted) return null

  if (timeLeft.done) {
    return (
      <div className="inline-flex items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-400/10 px-3.5 py-2 font-mono text-xs text-amber-200">
        <span>✦</span>
        <span>01/01/2027 chegou — Feliz Ano Novo!</span>
      </div>
    )
  }

  return (
    <div
      aria-label="Contagem regressiva para 1 de janeiro de 2027"
      className="flex flex-wrap items-center gap-3 rounded-2xl border border-amber-400/40 bg-[var(--bg-elevated)]/90 px-4 py-2.5 font-mono text-xs shadow-sm"
    >
      <span className="text-[11px] uppercase tracking-wider text-amber-300">
        Virada 01/01/2027
      </span>

      <div className="flex items-center gap-1.5 text-[var(--fg)]">
        <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-1 font-semibold text-amber-200">
          {pad(timeLeft.days)}d
        </span>
        <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-1 font-semibold text-amber-200">
          {pad(timeLeft.hours)}h
        </span>
        <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-1 font-semibold text-amber-200">
          {pad(timeLeft.minutes)}m
        </span>
        <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-1 font-semibold text-amber-200">
          {pad(timeLeft.seconds)}s
        </span>
      </div>
    </div>
  )
}
