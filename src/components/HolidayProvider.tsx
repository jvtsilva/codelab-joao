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
  getActiveHoliday,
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
  soundEnabled: boolean
  setHoliday: (mode: HolidayTheme) => void
  toggleChristmas: () => void
  toggleSound: () => void
}

const HolidayContext = createContext<HolidayContextValue>({
  holiday: 'off',
  isChristmas: false,
  soundEnabled: false,
  setHoliday: () => {},
  toggleChristmas: () => {},
  toggleSound: () => {},
})

export function HolidayProvider({ children }: { children: React.ReactNode }) {
  const [holiday, setHolidayState] = useState<HolidayTheme>('off')
  const [soundEnabled, setSoundEnabled] = useState(false)
  const holidayRef = useRef<HolidayTheme>('off')
  const dispatchingRef = useRef(false)

  useEffect(() => {
    const sync = () => {
      const active = getActiveHoliday()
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

    window.addEventListener(HOLIDAY_CHANGE_EVENT, onCustomChange)
    window.addEventListener('storage', sync)

    return () => {
      observer.disconnect()
      window.removeEventListener(HOLIDAY_CHANGE_EVENT, onCustomChange)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const setHoliday = useCallback((mode: HolidayTheme) => {
    holidayRef.current = mode
    setHolidayState(mode)

    dispatchingRef.current = true
    try {
      persistHolidayMode(mode)
    } finally {
      queueMicrotask(() => {
        dispatchingRef.current = false
      })
    }

    if (mode !== 'off' && isHolidaySoundEnabled()) {
      playHolidayChime(mode)
    }
  }, [])

  const toggleChristmas = useCallback(() => {
    setHoliday(holidayRef.current === 'christmas' ? 'off' : 'christmas')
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
        soundEnabled,
        setHoliday,
        toggleChristmas,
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
