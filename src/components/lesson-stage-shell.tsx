'use client'

import { useRef, type ReactNode } from 'react'

export function LessonStageShell({ children }: { children: ReactNode }) {
  const spotlightRef = useRef<HTMLDivElement | null>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = spotlightRef.current
    if (!el) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100)
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100)
    el.style.background = `radial-gradient(620px circle at ${x}% ${y}%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 65%)`
  }

  return (
    <main
      onMouseMove={handleMouseMove}
      className="relative flex-1 overflow-x-clip px-4 py-8 sm:px-8 sm:py-12"
    >
      {/* Spotlight que acompanha o cursor sem re-renderizar */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 motion-safe:transition-opacity motion-safe:duration-200"
        style={{
          background:
            'radial-gradient(620px circle at 50% 25%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 65%)',
        }}
      />

      {/* Aurora, grade e vinheta */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[24rem] w-[46rem] -translate-x-1/2 rounded-full bg-[var(--accent)]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[var(--accent)]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:2.5rem_2.5rem] opacity-25 [mask-image:radial-gradient(ellipse_85%_80%_at_50%_30%,#000_35%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,var(--bg)_100%)] opacity-75"
      />

      <div className="relative z-10">{children}</div>
    </main>
  )
}

export default LessonStageShell