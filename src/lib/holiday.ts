export const HOLIDAY_STORAGE_KEY = 'codelab_joao_holiday'
export const HOLIDAY_SOUND_KEY = 'codelab_joao_holiday_sound'
export const HOLIDAY_MANUAL_KEY = 'codelab_joao_holiday_manual'
export const HOLIDAY_CHANGE_EVENT = 'codelab-holiday-change'

export type HolidayTheme = 'christmas' | 'newyear' | 'neon' | 'off'

const TIME_ZONE = 'America/Sao_Paulo'

function getSaoPauloDateParts(date: Date = new Date()): {
  year: number
  month: number
  day: number
  hour: number
  minute: number
} {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(date)

  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0)
  return {
    year: get('year'),
    month: get('month'),
    day: get('day'),
    hour: get('hour'),
    minute: get('minute'),
  }
}

export function isDecember(date: Date = new Date()): boolean {
  return getSaoPauloDateParts(date).month === 12
}

export function getScheduledHoliday(date: Date = new Date()): HolidayTheme {
  const { year, month, day, hour } = getSaoPauloDateParts(date)

  // Janela temporária de teste para o deploy das 21:00 de 26/12/2026 (remover após validar)
  if (year === 2026 && month === 12 && day === 26 && hour >= 21) {
    return 'newyear'
  }

  if (month === 12 && day >= 1 && day <= 26) return 'christmas'
  if ((month === 12 && day >= 27) || (month === 1 && day <= 7)) return 'newyear'
  return 'off'
}

export function hasManualHolidayOverride(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.localStorage.getItem(HOLIDAY_MANUAL_KEY) === '1'
  } catch {
    return false
  }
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
  if (hasManualHolidayOverride() && saved) {
    return saved
  }

  return getScheduledHoliday()
}

export function isChristmasActive(): boolean {
  return getActiveHoliday() === 'christmas'
}

export function isNewYearActive(): boolean {
  return getActiveHoliday() === 'newyear'
}

export function setHolidayMode(
  mode: HolidayTheme,
  options?: { manual?: boolean },
): void {
  if (typeof document === 'undefined') return

  const root = document.documentElement
  if (mode === 'off') {
    root.removeAttribute('data-holiday')
  } else {
    root.setAttribute('data-holiday', mode)
  }

  try {
    window.localStorage.setItem(HOLIDAY_STORAGE_KEY, mode)
    if (options?.manual !== false) {
      window.localStorage.setItem(HOLIDAY_MANUAL_KEY, '1')
    }
  } catch {
    // Ignora storage bloqueado
  }

  window.dispatchEvent(
    new CustomEvent(HOLIDAY_CHANGE_EVENT, { detail: { mode } }),
  )
}

export function clearHolidayManualOverride(): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.removeItem(HOLIDAY_MANUAL_KEY)
  } catch {
    // Ignora storage bloqueado
  }
  setHolidayMode(getScheduledHoliday(), { manual: false })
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
