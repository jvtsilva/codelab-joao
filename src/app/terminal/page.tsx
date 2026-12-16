import { CodeTerminal } from '@/components/CodeTerminal'

export default function TerminalPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col justify-center gap-4 px-4 py-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Terminal livre</h1>
        <p className="text-sm text-zinc-500">
          Teste expressões, arrays, funções e lógica em JavaScript direto no navegador.
        </p>
      </div>

      <CodeTerminal />
    </main>
  )
}
