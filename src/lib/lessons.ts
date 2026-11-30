export interface LessonSection {
  heading: string
  body: string
  code?: string
}

export interface Lesson {
  id: string
  slug: string
  module: string
  title: string
  summary: string
  duration: string
  sections: LessonSection[]
}

export const LESSONS: Lesson[] = [
  {
    id: 'aula-01-logica-e-algoritmos',
    slug: 'logica-e-algoritmos',
    module: 'Módulo 01 · JavaScript do Zero',
    title: 'O Que É Programar: Lógica, Algoritmos e Execução Passo a Passo',
    summary:
      'Entenda como o computador lê instruções na ordem e como transformar um problema do dia a dia em passos claros.',
    duration: '15 min',
    sections: [
      {
        heading: '1. Programar É Dar Instruções Claras',
        body: 'Um computador não "adivinha" o que você quer. Ele executa exatamente o que você manda, uma instrução após a outra. Lógica de programação é organizar esses passos em uma ordem que faça sentido e resolva o problema.',
      },
      {
        heading: '2. Entrada, Processamento e Saída',
        body: 'Quase todo programa segue esse ciclo básico: recebe uma entrada (um valor, clique ou texto), processa esse valor seguindo uma regra e devolve uma saída (um resultado na tela ou um cálculo).',
        code: `// Exemplo simples de saída no console em JavaScript
console.log("Bem-vindo ao Codelab João!")
console.log("2 + 3 =", 2 + 3)`,
      },
      {
        heading: '3. Ordem Importa',
        body: 'Se você inverter a ordem dos passos — por exemplo, tentar mostrar o resultado antes de calcular ou definir o valor — o programa falha ou produz um resultado errado. Ler e escrever código exige atenção à sequência.',
      },
    ],
  },
  {
    id: 'aula-02-variaveis-e-tipos',
    slug: 'variaveis-e-tipos',
    module: 'Módulo 01 · JavaScript do Zero',
    title: 'Variáveis e Tipos Básicos: Guardando Informações na Memória',
    summary:
      'Aprenda a criar caixas nomeadas com const e let e a diferenciar textos, números e valores verdadeiro/falso.',
    duration: '20 min',
    sections: [
      {
        heading: '1. O Que É uma Variável',
        body: 'Uma variável é como uma caixinha com etiqueta na memória do programa onde você guarda um valor para usar depois. Use `const` quando o valor não deve mudar e `let` quando o valor pode ser atualizado.',
        code: `const plataforma = "Codelab João"
let aulasConcluidas = 0

aulasConcluidas = aulasConcluidas + 1
console.log(plataforma, aulasConcluidas)`,
      },
      {
        heading: '2. String, Number e Boolean',
        body: 'No JavaScript, cada valor tem um tipo: `string` para textos (entre aspas), `number` para números (inteiros ou decimais) e `boolean` para `true` ou `false`. Misturar tipos sem perceber é uma fonte comum de bugs para quem está começando.',
        code: `const aluno = "João"
const pontuacao = 100
const aprovado = true

console.log(typeof aluno, typeof pontuacao, typeof aprovado)`,
      },
      {
        heading: '3. Nomes Que Fazem Sentido',
        body: 'Evite nomes vagos como `x` ou `dado1` quando o código cresce. Nomes claros como `totalPontos` ou `estaLogado` tornam a lógica mais fácil de ler e corrigir.',
      },
    ],
  },
  {
    id: 'aula-03-condicoes-if-else',
    slug: 'condicoes-if-else',
    module: 'Módulo 01 · JavaScript do Zero',
    title: 'Tomando Decisões com if, else if e else',
    summary:
      'Faça o código escolher caminhos diferentes de acordo com comparações e condições lógicas.',
    duration: '20 min',
    sections: [
      {
        heading: '1. Comparando Valores',
        body: 'Para tomar decisões, o programa compara valores e obtém `true` ou `false`. Em JavaScript, prefira `===` (igualdade estrita) e `!==` (diferença estrita) para evitar conversões implícitas inesperadas.',
        code: `const nota = 7
console.log(nota >= 7) // true
console.log(nota === 10) // false`,
      },
      {
        heading: '2. Estruturas Condicionais',
        body: 'Com `if` e `else`, você executa um bloco quando a condição é verdadeira e outro quando não é. Se houver mais de dois cenários, use `else if` no meio.',
        code: `const idade = 16

if (idade >= 18) {
  console.log("Acesso completo liberado.")
} else if (idade >= 13) {
  console.log("Acesso juvenil liberado.")
} else {
  console.log("Acesso infantil.")
}`,
      },
      {
        heading: '3. Cuidado com a Ordem das Condições',
        body: 'O JavaScript testa as condições de cima para baixo e entra no primeiro bloco que for verdadeiro. Coloque sempre as regras mais específicas ou restritivas antes das mais amplas.',
      },
    ],
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug)
}