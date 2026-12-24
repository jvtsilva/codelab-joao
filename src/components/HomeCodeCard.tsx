'use client'

import { ChristmasTreeAccent } from '@/components/ChristmasScene'

export function HomeCodeCard() {
  return (
    <div className="group/hero relative lg:col-span-5">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/35 via-[var(--accent)]/10 to-[var(--accent)]/25 opacity-60 blur-xl"
      />
      <div className="christmas-card-frame relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
          </div>
          <span className="font-mono text-xs text-[var(--fg-muted)]">
            codelab/<span className="text-[var(--fg)]">aula-01.js</span>
          </span>
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
            <ChristmasTreeAccent className="h-4 w-3.5" />
            node
          </span>
        </div>

        <div className="overflow-x-auto px-4 py-4 font-mono text-xs leading-6 sm:text-[13px]">
          <p className="text-[var(--fg-muted)]">
            <span className="text-[var(--accent)]">{'//'}</span>{' '}
            <span className="text-[var(--fg-muted)]">node aula-01.js</span>
          </p>
          <p className="text-[var(--fg-muted)]">
            console.<span className="text-sky-400">log</span>(
            <span className="text-emerald-400">&quot;1. Pensar no passo a passo&quot;</span>)
          </p>
          <p className="text-[var(--fg-muted)]">
            console.<span className="text-sky-400">log</span>(
            <span className="text-emerald-400">&quot;2. Escrever o código&quot;</span>)
          </p>
          <p className="text-[var(--fg-muted)]">
            console.<span className="text-sky-400">log</span>(
            <span className="text-emerald-400">&quot;3. Rodar no terminal&quot;</span>)
          </p>
          <p className="text-[var(--fg-muted)]">
            <span className="text-[var(--accent)]">{'//'}</span>{' '}
            <span className="text-emerald-400">pronto para executar</span>
            <span
              aria-hidden="true"
              className="ml-1.5 inline-block h-3.5 w-2 translate-y-0.5 bg-[var(--accent)]"
            />
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-2.5 font-mono text-[11px] text-[var(--fg-muted)]">
          <span>passo a passo · prática real</span>
          <span className="text-emerald-500">● pronto</span>
        </div>
      </div>
    </div>
  )
}
