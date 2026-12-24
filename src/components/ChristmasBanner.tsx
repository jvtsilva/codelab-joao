'use client'

import { useHoliday } from '@/components/HolidayProvider'

export function ChristmasBanner() {
  const { isChristmas, setHoliday } = useHoliday()

  if (!isChristmas) return null

  return (
    <div
      role="region"
      aria-label="Aviso de Natal"
      className="relative z-30 border-b border-[var(--accent)]/30 bg-gradient-to-r from-red-950/90 via-emerald-950/90 to-red-950/90 px-4 py-2 text-center text-xs font-medium text-amber-50"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-1">
        <span>🎄 Edição especial de Natal no Codelab João — feliz código e boas festas!</span>
        <button
          type="button"
          onClick={() => setHoliday('off')}
          className="cursor-pointer rounded border border-amber-200/30 bg-black/25 px-2 py-0.5 text-[11px] font-semibold text-amber-200 hover:bg-black/40"
        >
          Desativar
        </button>
      </div>
    </div>
  )
}
