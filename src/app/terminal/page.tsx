import type { Metadata } from 'next'
import { CodeTerminal } from '@/components/CodeTerminal'

export const metadata: Metadata = {
  title: 'Editor | codelab_joão',
  description: 'Editor de código JavaScript com terminal integrado no navegador.',
}

export default function TerminalPage() {
  return (
    <main className="w-full">
      <CodeTerminal />
    </main>
  )
}
