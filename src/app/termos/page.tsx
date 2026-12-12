import Link from 'next/link'
import { LessonStageShell } from '@/components/lesson-stage-shell'

export default function TermosPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <LessonStageShell>
        <div className="mx-auto w-full max-w-3xl space-y-6">
          {/* Barra superior da página */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Regras da Plataforma
            </span>

            <Link
              href="/"
              className="inline-flex min-h-[36px] items-center rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)]/80 px-3.5 py-1.5 font-mono text-xs text-[var(--fg-muted)] transition hover:border-[var(--accent)] hover:text-[var(--fg)]"
            >
              &larr; Voltar ao início
            </Link>
          </div>

          {/* Documento em card estilo estúdio */}
          <div className="relative group/doc">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[var(--accent)]/30 via-[var(--accent)]/10 to-[var(--accent)]/25 blur-xl opacity-60 transition-opacity duration-300 group-hover/doc:opacity-100"
            />
            <article className="relative space-y-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]/95 p-5 sm:p-8 text-sm leading-relaxed text-[var(--fg-muted)] shadow-2xl backdrop-blur-xl">
              <div className="border-b border-[var(--border)] pb-6">
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
                  docs/termos.md
                </span>
                <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                  Termos de Uso
                </h1>
                <p className="mt-2 text-xs font-mono">Última atualização: Dezembro de 2026</p>
              </div>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">1. Objeto da Plataforma</h2>
                <p>
                  O <strong className="text-[var(--fg)]">Codelab João</strong> é um ambiente
                  educacional voltado ao ensino prático de programação, oferecendo aulas, desafios de
                  lógica e acompanhamento individual de progresso.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">2. Cadastro e Conta Pessoal</h2>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    Parte das aulas, exercícios e do armazenamento local no navegador pode ser
                    utilizada sem login prévio, enquanto a conta pessoal habilita a sincronização na
                    nuvem e o painel de acompanhamento.
                  </li>
                  <li>
                    Quando você criar uma conta, ela é pessoal e intransferível e deve conter
                    informações verdadeiras. Você é responsável pela confidencialidade da sua senha e
                    pela atividade realizada na sua sessão.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">3. Uso Adequado</h2>
                <p>Ao utilizar a plataforma, você concorda em não:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    Executar automações, varreduras abusivas ou tentativas de contornar mecanismos de
                    autenticação e proteção anti-bot;
                  </li>
                  <li>
                    Explorar vulnerabilidades, interferir na disponibilidade do serviço ou tentar
                    acessar dados de outros usuários;
                  </li>
                  <li>
                    Reproduzir ou redistribuir comercialmente os materiais didáticos sem autorização
                    prévia.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">
                  4. Propriedade Intelectual
                </h2>
                <p>
                  Os textos, enunciados, exemplos didáticos e a estrutura da plataforma pertencem ao{' '}
                  <strong className="text-[var(--fg)]">Codelab João</strong>. Os códigos escritos por
                  você durante os exercícios permanecem de sua autoria para estudo e portfólio.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">
                  5. Disponibilidade e Encerramento
                </h2>
                <p>
                  A plataforma pode passar por atualizações técnicas e melhorias contínuas. Contas
                  que violem estes Termos ou representem risco à segurança do sistema poderão ser
                  suspensas. Você também pode encerrar sua conta a qualquer momento conforme previsto
                  na{' '}
                  <Link href="/privacidade" className="text-[var(--accent)] hover:underline">
                    Política de Privacidade
                  </Link>
                  .
                </p>
              </section>
            </article>
          </div>
        </div>
      </LessonStageShell>

      <footer className="relative z-10 border-t border-[var(--border)] bg-[var(--bg-elevated)]/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-4xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-6 sm:px-8 text-xs text-[var(--fg-muted)]">
          <p className="font-mono">© 2026 Codelab João</p>
          <Link href="/privacidade" className="hover:text-[var(--fg)] hover:underline">
            Política de Privacidade
          </Link>
        </div>
      </footer>
    </div>
  )
}
