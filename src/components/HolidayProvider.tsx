'use client'

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import {
  clearHolidayManualOverride as clearManualOverrideLib,
  getActiveHoliday,
  getScheduledHoliday,
  hasManualHolidayOverride,
  HOLIDAY_CHANGE_EVENT,
  type HolidayTheme,
  isHolidaySoundEnabled,
  setHolidayMode as persistHolidayMode,
  setHolidaySoundEnabled as persistSoundEnabled,
} from '@/lib/holiday'
import { playHolidayChime } from '@/lib/holiday-sound'

interface HolidayContextValue {
  holiday: HolidayTheme
  isChristmas: boolean
  isNewYear: boolean
  soundEnabled: boolean
  setHoliday: (mode: HolidayTheme) => void
  clearManualOverride: () => void
  toggleChristmas: () => void
  toggleNewYear: () => void
  toggleSound: () => void
}

const HolidayContext = createContext<HolidayContextValue>({
  holiday: 'off',
  isChristmas: false,
  isNewYear: false,
  soundEnabled: false,
  setHoliday: () => {},
  clearManualOverride: () => {},
  toggleChristmas: () => {},
  toggleNewYear: () => {},
  toggleSound: () => {},
})

export function HolidayProvider({ children }: { children: React.ReactNode }) {
  const [holiday, setHolidayState] = useState<HolidayTheme>('off')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const holidayRef = useRef<HolidayTheme>('off')
  const dispatchingRef = useRef(false)

  const applyMode = useCallback((mode: HolidayTheme, options?: { manual?: boolean }) => {
    holidayRef.current = mode
    setHolidayState(mode)

    dispatchingRef.current = true
    try {
      persistHolidayMode(mode, options)
    } finally {
      queueMicrotask(() => {
        dispatchingRef.current = false
      })
    }
  }, [])

  useEffect(() => {
    const sync = () => {
      const currentAttr = document.documentElement.getAttribute('data-holiday')
      const hasManual = hasManualHolidayOverride()
      const active =
        !hasManual && currentAttr === null
          ? getScheduledHoliday()
          : getActiveHoliday()

      if (!hasManual && currentAttr !== (active === 'off' ? null : active)) {
        applyMode(active, { manual: false })
        setSoundEnabled(isHolidaySoundEnabled())
        return
      }

      holidayRef.current = active
      setHolidayState(active)
      setSoundEnabled(isHolidaySoundEnabled())
    }

    sync()

    const onCustomChange = (event: Event) => {
      if (dispatchingRef.current) return
      const detail = (event as CustomEvent<{ mode?: HolidayTheme }>).detail
      const next = detail?.mode ?? getActiveHoliday()
      holidayRef.current = next
      setHolidayState(next)
    }

    const observer = new MutationObserver(() => {
      if (dispatchingRef.current) return
      sync()
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-holiday'],
    })

    const interval = window.setInterval(() => {
      if (dispatchingRef.current || hasManualHolidayOverride()) return
      const scheduled = getScheduledHoliday()
      if (scheduled !== holidayRef.current) {
        applyMode(scheduled, { manual: false })
      }
    }, 30_000)

    window.addEventListener(HOLIDAY_CHANGE_EVENT, onCustomChange)
    window.addEventListener('storage', sync)

    return () => {
      window.clearInterval(interval)
      observer.disconnect()
      window.removeEventListener(HOLIDAY_CHANGE_EVENT, onCustomChange)
      window.removeEventListener('storage', sync)
    }
  }, [applyMode])

  const setHoliday = useCallback(
    (mode: HolidayTheme) => {
      applyMode(mode, { manual: true })
      if (mode !== 'off' && isHolidaySoundEnabled()) {
        playHolidayChime(mode)
      }
    },
    [applyMode],
  )

  const clearManualOverride = useCallback(() => {
    dispatchingRef.current = true
    try {
      clearManualOverrideLib()
    } finally {
      queueMicrotask(() => {
        dispatchingRef.current = false
      })
    }
    const scheduled = getScheduledHoliday()
    holidayRef.current = scheduled
    setHolidayState(scheduled)
  }, [])

  const toggleChristmas = useCallback(() => {
    setHoliday(holidayRef.current === 'christmas' ? 'off' : 'christmas')
  }, [setHoliday])

  const toggleNewYear = useCallback(() => {
    setHoliday(holidayRef.current === 'newyear' ? 'off' : 'newyear')
  }, [setHoliday])

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      persistSoundEnabled(next)
      if (next && holidayRef.current !== 'off') {
        playHolidayChime(holidayRef.current)
      }
      return next
    })
  }, [])

  return (
    <HolidayContext.Provider
      value={{
        holiday,
        isChristmas: holiday === 'christmas',
        isNewYear: holiday === 'newyear',
        soundEnabled,
        setHoliday,
        clearManualOverride,
        toggleChristmas,
        toggleNewYear,
        toggleSound,
      }}
    >
      {children}
    </HolidayContext.Provider>
  )
}

export function useHoliday() {
  return useContext(HolidayContext)
}
