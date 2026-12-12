import Link from 'next/link'
import { LessonStageShell } from '@/components/lesson-stage-shell'

export default function PrivacidadePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <LessonStageShell>
        <div className="mx-auto w-full max-w-3xl space-y-6">
          {/* Barra superior da página */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
              Conformidade LGPD · Lei nº 13.709/2018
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
                  docs/privacidade.md
                </span>
                <h1 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[var(--fg)]">
                  Política de Privacidade
                </h1>
                <p className="mt-2 text-xs font-mono">Última atualização: Dezembro de 2026</p>
              </div>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">
                  1. Dados Coletados e Finalidade
                </h2>
                <p>
                  O <strong className="text-[var(--fg)]">Codelab João</strong> coleta apenas os dados
                  estritamente necessários para autenticação, segurança da conta e registro do seu
                  progresso de aprendizagem:
                </p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>
                    <strong className="text-[var(--fg)]">Nome completo:</strong> usado para
                    identificação no seu painel de estudante.
                  </li>
                  <li>
                    <strong className="text-[var(--fg)]">Endereço de e-mail e credenciais:</strong>{' '}
                    utilizados exclusivamente para login, recuperação de acesso e comunicações
                    essenciais da conta.
                  </li>
                  <li>
                    <strong className="text-[var(--fg)]">
                      Histórico de aulas e desafios concluídos:
                    </strong>{' '}
                    armazenado localmente no navegador e sincronizado na sua conta quando você está
                    autenticado para acompanhar sua evolução na plataforma.
                  </li>
                  <li>
                    <strong className="text-[var(--fg)]">Dados técnicos de segurança:</strong>{' '}
                    verificação anti-bot (Cloudflare Turnstile) e registros mínimos de autenticação
                    para prevenir abuso e acessos automatizados.
                  </li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">2. Base Legal (LGPD)</h2>
                <p>
                  O tratamento dos seus dados ocorre mediante o seu{' '}
                  <strong className="text-[var(--fg)]">consentimento expresso</strong> no momento do
                  cadastro (Art. 7º, I, da LGPD) e para a execução regular dos serviços educacionais
                  disponibilizados na plataforma (Art. 7º, V).
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">
                  3. Armazenamento e Segurança
                </h2>
                <p>
                  Os dados são armazenados em infraestrutura com criptografia em trânsito (HTTPS/TLS)
                  e em repouso. O banco de dados aplica políticas de isolamento por usuário{' '}
                  <strong className="text-[var(--fg)]">Row Level Security (RLS)</strong>, garantindo
                  que cada estudante acesse apenas os próprios registros de perfil e progresso.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">
                  4. Compartilhamento com Operadores
                </h2>
                <p>
                  Não vendemos nem compartilhamos dados pessoais para fins publicitários. Utilizamos
                  apenas provedores técnicos essenciais para operar a plataforma (hospedagem da
                  aplicação, banco de dados/autenticação e proteção contra bots), todos sujeitos a
                  obrigações de confidencialidade e segurança.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--fg)]">
                  5. Seus Direitos como Titular (Art. 18 da LGPD)
                </h2>
                <p>A qualquer momento, você pode solicitar:</p>
                <ul className="list-disc space-y-1.5 pl-5">
                  <li>Confirmação e acesso aos dados pessoais mantidos sobre a sua conta;</li>
                  <li>Correção de dados incompletos ou desatualizados;</li>
                  <li>Revogação do consentimento e exclusão definitiva da conta e do histórico.</li>
                </ul>
                <p>
                  Para exercer esses direitos ou tirar dúvidas sobre privacidade, entre em contato
                  pelo e-mail{' '}
                  <a
                    href="mailto:codelab.joao@gmail.com"
                    className="font-mono text-[var(--accent)] hover:underline"
                  >
                    codelab.joao@gmail.com
                  </a>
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
          <Link href="/termos" className="hover:text-[var(--fg)] hover:underline">
            Termos de Uso
          </Link>
        </div>
      </footer>
    </div>
  )
}
