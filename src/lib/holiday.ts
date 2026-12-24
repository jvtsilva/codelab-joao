export const HOLIDAY_STORAGE_KEY = 'codelab_joao_holiday'
export const HOLIDAY_SOUND_KEY = 'codelab_joao_holiday_sound'
export const HOLIDAY_CHANGE_EVENT = 'codelab-holiday-change'

export type HolidayTheme = 'christmas' | 'newyear' | 'neon' | 'off'

export function isDecember(date: Date = new Date()): boolean {
  return date.getMonth() === 11
}

export function getStoredHoliday(): HolidayTheme | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(HOLIDAY_STORAGE_KEY)
    if (raw === 'christmas' || raw === 'newyear' || raw === 'neon' || raw === 'off') {
      return raw
    }
    return null
  } catch {
    return null
  }
}

export function getActiveHoliday(): HolidayTheme {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-holiday')
    if (attr === 'christmas' || attr === 'newyear' || attr === 'neon' || attr === 'off') {
      return attr
    }
  }

  const saved = getStoredHoliday()
  if (saved === 'christmas' || saved === 'newyear' || saved === 'neon') {
    return saved
  }
  if (isDecember()) return 'christmas'
  return saved ?? 'off'
}

export function isChristmasActive(): boolean {
  return getActiveHoliday() === 'christmas'
}

export function setHolidayMode(mode: HolidayTheme): void {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  if (mode === 'off') {
    root.removeAttribute('data-holiday')
  } else {
    root.setAttribute('data-holiday', mode)
  }

  try {
    window.localStorage.setItem(HOLIDAY_STORAGE_KEY, mode)
  } catch {
    // Ignora storage bloqueado
  }

  window.dispatchEvent(
    new CustomEvent(HOLIDAY_CHANGE_EVENT, { detail: { mode } })
  )
}

export function setChristmasMode(enabled: boolean): void {
  setHolidayMode(enabled ? 'christmas' : 'off')
}

export function isHolidaySoundEnabled(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(HOLIDAY_SOUND_KEY) === 'on'
  } catch {
    return false
  }
}

export function setHolidaySoundEnabled(enabled: boolean): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(HOLIDAY_SOUND_KEY, enabled ? 'on' : 'off')
  } catch {
    // Ignora storage bloqueado
  }
}
