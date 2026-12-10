export type LessonSectionKind =
  | 'concept'
  | 'code'
  | 'trace'
  | 'pitfall'
  | 'challenge'
  | 'quiz'
  | 'fill'
  | 'hangman'
  | 'wordsearch'
  | 'order'
  | 'bug'
  | 'blocks'
  | 'match'
  | 'predict'
  | 'tf'
  | 'chips'

export interface QuizData {
  question: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface FillData {
  promptBefore: string
  promptAfter: string
  answer: string
  hint: string
}

export interface HangmanData {
  word: string
  clue: string
  maxMistakes?: number
}

export interface WordSearchData {
  grid: string[][]
  targets: string[]
}

export interface OrderData {
  instruction: string
  steps: string[]
}

export interface BugData {
  lines: string[]
  bugLineIndex: number
  explanation: string
}

export interface BlocksData {
  instruction: string
  availableBlocks: string[]
  correctSequence: string[]
  jsPreview: string
}

export interface MatchPair {
  left: string
  right: string
}

export interface MatchData {
  instruction: string
  pairs: MatchPair[]
}

export interface PredictData {
  snippet: string
  options: string[]
  correctIndex: number
  explanation: string
}

export interface TfData {
  statement: string
  isTrue: boolean
  explanation: string
}

export interface ChipsData {
  promptBefore: string
  promptAfter: string
  choices: string[]
  answer: string
  explanation: string
}

export interface LessonSection {
  heading: string
  body: string
  code?: string
  kind?: LessonSectionKind
  hints?: string[]
  consolePreview?: string[]
  quiz?: QuizData
  fill?: FillData
  hangman?: HangmanData
  wordsearch?: WordSearchData
  order?: OrderData
  bug?: BugData
  blocks?: BlocksData
  match?: MatchData
  predict?: PredictData
  tf?: TfData
  chips?: ChipsData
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

const MODULO_UNICO = 'Módulo 01 · Fundamentos da Lógica de Programação'

export const LESSONS: Lesson[] = [
  {
    id: 'aula-01-o-que-e-algoritmo',
    slug: 'o-que-e-algoritmo',
    module: MODULO_UNICO,
    title: 'Aula 01 — O Que É um Algoritmo?',
    summary:
      'Descubra por que a ordem muda tudo, preveja saídas, teste V ou F, encaixe blocos, ordene passos e cace na grade.',
    duration: '18 min',
    sections: [
      {
        heading: 'Quando a Ordem Sai Errada',
        kind: 'pitfall',
        body: 'Calçar o tênis antes da meia ou mostrar o resultado antes de calcular dá ruim. O computador executa **exatamente** o que está escrito, de cima para baixo, sem adivinhar nada.',
        hints: [
          'Pense no que precisa acontecer primeiro para o próximo passo fazer sentido.',
          'O computador não pula linhas nem corrige ordem sozinho.',
        ],
      },
      {
        heading: 'Primeiro Script no Terminal',
        kind: 'code',
        body: 'Salve como `aula-01.js` e rode `node aula-01.js` para ver a sequência rodando.',
        code: `// Arquivo: aula-01.js
// Execute no terminal com: node aula-01.js

console.log("1. Abrir o editor")
console.log("2. Escrever o codigo")
console.log("3. Rodar com node")`,
        consolePreview: [
          '1. Abrir o editor',
          '2. Escrever o codigo',
          '3. Rodar com node',
        ],
      },
      {
        heading: 'Verdadeiro ou Falso Relâmpago',
        kind: 'tf',
        body: 'Responda rápido para aquecer a lógica.',
        tf: {
          statement: 'Se você trocar duas linhas de lugar, o computador entende a intenção e corrige sozinho.',
          isTrue: false,
          explanation: 'O computador segue exatamente a ordem escrita do topo para baixo.',
        },
      },
      {
        heading: 'Encaixe de Blocos: Primeiro Log',
        kind: 'blocks',
        body: 'Clique nos blocos na ordem para conectar uma instrução que exibe `"Ola Node"` no console.',
        blocks: {
          instruction: 'Conecte os 3 blocos na sequência certa:',
          availableBlocks: ['"Ola Node"', 'console.log(', ')'],
          correctSequence: ['console.log(', '"Ola Node"', ')'],
          jsPreview: 'console.log("Ola Node")',
        },
      },
      {
        heading: 'Ordene a Sequência Certa',
        kind: 'order',
        body: 'Coloque as ações na ordem lógica em que elas acontecem.',
        order: {
          instruction: 'Use ↑ e ↓ para ordenar os passos de rodar um script:',
          steps: [
            'Rodar node script.js no terminal',
            'Escrever as linhas de codigo',
            'Salvar o arquivo script.js',
          ],
        },
      },
      {
        heading: 'Caça-Palavra Cascudo: Termos da Base',
        kind: 'wordsearch',
        body: 'As palavras podem estar na horizontal, vertical, diagonal ou ao contrário. Ache ORDEM, PASSO e NODE!',
        wordsearch: {
          targets: ['ORDEM', 'PASSO', 'NODE'],
          grid: [
            ['O', 'R', 'D', 'E', 'M', 'A', 'N', 'O'],
            ['N', 'P', 'A', 'S', 'S', 'O', 'D', 'R'],
            ['O', 'L', 'R', 'J', 'H', 'G', 'E', 'D'],
            ['D', 'E', 'D', 'O', 'W', 'Q', 'D', 'E'],
            ['E', 'T', 'R', 'M', 'U', 'I', 'O', 'M'],
            ['M', 'A', 'P', 'A', 'S', 'S', 'O', 'N'],
            ['S', 'O', 'L', 'N', 'O', 'D', 'E', 'Z'],
            ['R', 'E', 'V', 'E', 'R', 'S', 'O', 'W'],
          ],
        },
      },
      {
        heading: 'Teste Rápido Estilo Mimo',
        kind: 'quiz',
        body: 'Veja como o computador lê instruções sem bom senso.',
        quiz: {
          question: 'Se um programa imprime o resultado antes de calcular a soma, o que acontece?',
          options: [
            'Ele calcula sozinho antes de imprimir',
            'Ele executa na ordem escrita e pode mostrar valor errado ou vazio',
            'Ele pula a linha errada automaticamente',
          ],
          correctIndex: 1,
          explanation: 'O código roda de cima para baixo na ordem exata em que foi escrito.',
        },
      },
    ],
  },
  {
    id: 'aula-02-pseudocodigo',
    slug: 'pseudocodigo',
    module: MODULO_UNICO,
    title: 'Aula 02 — Pseudocódigo: Rascunho Antes do Código',
    summary:
      'Planeje entrada, processo e saída em português simples, conecte etapas e teste na forca.',
    duration: '20 min',
    sections: [
      {
        heading: 'Rascunhar Antes de Codar',
        kind: 'concept',
        body: 'Pseudocódigo é escrever a ideia em português claro antes de brigar com a sintaxe: **o que entra**, **o que calcula** e **o que sai**.',
      },
      {
        heading: 'Do Rascunho Para o JavaScript',
        kind: 'code',
        body: 'Rode `node aula-02.js` no terminal e veja o fluxo.',
        code: `// Arquivo: aula-02.js
// Execute no terminal com: node aula-02.js

// Entrada: distancia (10) e tempo (50)
// Processo: ritmo = tempo / distancia
// Saida: mostrar ritmo

const distancia = 10
const tempo = 50
const ritmo = tempo / distancia

console.log("Minutos por km:", ritmo)`,
        consolePreview: ['Minutos por km: 5'],
      },
      {
        heading: 'Preveja a Saída',
        kind: 'predict',
        body: 'Olhe o cálculo antes de rodar e chute o que aparece no terminal.',
        predict: {
          snippet: `const km = 6\nconst min = 30\nconsole.log(min / km)`,
          options: ['5', '24', '630'],
          correctIndex: 0,
          explanation: '30 dividido por 6 é igual a 5.',
        },
      },
      {
        heading: 'Conecte os Blocos do Fluxo',
        kind: 'blocks',
        body: 'Monte a trilha clássica de um algoritmo: Entrada -> Processo -> Saída.',
        blocks: {
          instruction: 'Clique nos blocos para ligar o fluxo completo:',
          availableBlocks: ['Processo', 'Saída', 'Entrada'],
          correctSequence: ['Entrada', 'Processo', 'Saída'],
          jsPreview: '// 1. Entrada -> 2. Processo -> 3. Saída',
        },
      },
      {
        heading: 'Forca da Lógica',
        kind: 'hangman',
        body: 'Descubra a palavra-chave que representa o resultado final exibido pelo programa.',
        hangman: {
          word: 'SAIDA',
          clue: 'O que o programa devolve ou mostra no final (ex.: console.log)',
          maxMistakes: 5,
        },
      },
    ],
  },
  {
    id: 'aula-03-variaveis-e-tipos-de-dados',
    slug: 'variaveis-e-tipos-de-dados',
    module: MODULO_UNICO,
    title: 'Aula 03 — Variáveis e Tipos de Dados',
    summary:
      'Guarde valores em const e let, encaixe fichas, conecte blocos, cace o bug e complete lacunas.',
    duration: '22 min',
    sections: [
      {
        heading: 'Caixas Com Etiqueta e Troca de Valor',
        kind: 'code',
        body: 'Rode `node aula-03.js` e observe `let` mudando enquanto `const` fica firme.',
        code: `// Arquivo: aula-03.js
// Execute no terminal com: node aula-03.js

const jogo = "Codelab"
let vidas = 3
let ativo = true

vidas = 2
console.log(jogo, vidas, ativo)`,
        consolePreview: ['Codelab 2 true'],
      },
      {
        heading: 'Encaixe a Ficha Certa',
        kind: 'chips',
        body: 'Escolha a ficha que cria uma variável que pode mudar depois.',
        chips: {
          promptBefore: '',
          promptAfter: ' energia = 100',
          choices: ['const', 'let', 'true'],
          answer: 'let',
          explanation: 'Com let você pode atualizar energia depois (ex.: energia = 80).',
        },
      },
      {
        heading: 'Blocos de Variável',
        kind: 'blocks',
        body: 'Encaixe os blocos para criar uma variável mutável `let pontos = 10`.',
        blocks: {
          instruction: 'Monte a declaração na ordem:',
          availableBlocks: ['=', 'let', '10', 'pontos'],
          correctSequence: ['let', 'pontos', '=', '10'],
          jsPreview: 'let pontos = 10',
        },
      },
      {
        heading: 'Caça ao Bug: const vs. let',
        kind: 'bug',
        body: 'Clique na linha que tenta alterar um valor declarado com `const`.',
        bug: {
          lines: [
            'const recorde = 100',
            'let pontos = 50',
            'recorde = 150',
            'console.log(recorde, pontos)',
          ],
          bugLineIndex: 2,
          explanation:
            'Variáveis declaradas com const não podem receber um novo valor com = depois de criadas.',
        },
      },
      {
        heading: 'Complete a Lacuna',
        kind: 'fill',
        body: 'Escolha a palavra certa para criar uma variável que vai mudar de valor depois.',
        fill: {
          promptBefore: '',
          promptAfter: ' pontos = 0',
          answer: 'let',
          hint: 'Usada quando o valor pode ser reatribuído (3 letras)',
        },
      },
    ],
  },
  {
    id: 'aula-04-entrada-e-saida-de-dados',
    slug: 'entrada-e-saida-de-dados',
    module: MODULO_UNICO,
    title: 'Aula 04 — Entrada e Saída de Dados',
    summary:
      'Receba valores pelo terminal com process.argv, conecte pares e teste no quiz.',
    duration: '20 min',
    sections: [
      {
        heading: 'Conversando Pelo Terminal',
        kind: 'code',
        body: 'Rode `node aula-04.js Ana 25` no terminal.',
        code: `// Arquivo: aula-04.js
// Execute no terminal com: node aula-04.js Ana 25

const nome = process.argv[2] || "Aluno"
const extra = Number(process.argv[3] || 0)
console.log("Total:", 100 + extra, "-", nome)`,
        consolePreview: ['Total: 125 - Ana'],
      },
      {
        heading: 'Combine os Pares Estilo Duolingo',
        kind: 'match',
        body: 'Clique em um item da esquerda e no par correspondente da direita.',
        match: {
          instruction: 'Ligue cada recurso ao seu papel:',
          pairs: [
            { left: 'process.argv[2]', right: 'Lê argumento do terminal' },
            { left: 'Number("25")', right: 'Converte texto em número' },
            { left: 'console.log()', right: 'Mostra saída no terminal' },
          ],
        },
      },
      {
        heading: 'Escolha Rápida: Texto vs. Número',
        kind: 'quiz',
        body: 'Argumentos vindos do terminal chegam como texto.',
        quiz: {
          question: 'Se entrada1 = "10" e entrada2 = "20" (sem Number), o que faz "10" + "20"?',
          options: [
            'Soma e dá 30',
            'Junta os textos e vira "1020"',
            'Da erro de sintaxe no Node',
          ],
          correctIndex: 1,
          explanation: 'Com strings, o operador + concatena (junta) os textos.',
        },
      },
    ],
  },
  {
    id: 'aula-05-operadores-aritmeticos',
    slug: 'operadores-aritmeticos',
    module: MODULO_UNICO,
    title: 'Aula 05 — Operadores Aritméticos (+, -, *, /, %)',
    summary:
      'Faça contas, conecte operadores e descubra o resto da divisão (%) com caça-palavra e desafio.',
    duration: '20 min',
    sections: [
      {
        heading: 'O Truque do Resto (%)',
        kind: 'concept',
        body: '`%` devolve **o que sobra** da divisão. Se `numero % 2 === 0`, não sobra nada — o número é par.',
      },
      {
        heading: 'Contas e Resto no Node',
        kind: 'code',
        body: 'Execute `node aula-05.js` no terminal.',
        code: `// Arquivo: aula-05.js
// Execute no terminal com: node aula-05.js

console.log("10 % 3 =", 10 % 3)
console.log("14 % 2 =", 14 % 2)`,
        consolePreview: ['10 % 3 = 1', '14 % 2 = 0'],
      },
      {
        heading: 'Preveja o Resto',
        kind: 'predict',
        body: 'Quanto sobra ao dividir 9 por 2?',
        predict: {
          snippet: `console.log(9 % 2)`,
          options: ['1', '0', '4.5'],
          correctIndex: 0,
          explanation: '9 dividido por 2 dá 4 e sobra 1.',
        },
      },
      {
        heading: 'Combine os Operadores',
        kind: 'match',
        body: 'Conecte cada símbolo matemático ao que ele faz.',
        match: {
          instruction: 'Ligue o operador à operação:',
          pairs: [
            { left: '%', right: 'Resto da divisão' },
            { left: '*', right: 'Multiplicação' },
            { left: '/', right: 'Divisão' },
          ],
        },
      },
      {
        heading: 'Caça-Palavra Cascudo: Operações',
        kind: 'wordsearch',
        body: 'Procure em qualquer direção (inclusive diagonal e reverso): SOMA, RESTO e PAR.',
        wordsearch: {
          targets: ['SOMA', 'RESTO', 'PAR'],
          grid: [
            ['S', 'R', 'E', 'S', 'T', 'O', 'P', 'A'],
            ['O', 'O', 'M', 'A', 'R', 'S', 'A', 'R'],
            ['M', 'E', 'S', 'O', 'E', 'T', 'R', 'O'],
            ['A', 'T', 'R', 'P', 'S', 'O', 'M', 'A'],
            ['P', 'A', 'R', 'A', 'T', 'R', 'E', 'S'],
            ['A', 'R', 'E', 'S', 'T', 'O', 'P', 'A'],
            ['R', 'S', 'O', 'M', 'A', 'R', 'E', 'S'],
            ['T', 'O', 'P', 'A', 'R', 'S', 'O', 'M'],
          ],
        },
      },
      {
        heading: 'Mini-Desafio de Cálculo',
        kind: 'challenge',
        body: 'Calcule quantas fatias sobram ao dividir `11` fatias entre `4` pessoas usando `%` e anote aqui.',
        hints: [
          '4 cabe 2 vezes dentro de 11 (2 * 4 = 8).',
          'Quanto falta de 8 para chegar em 11?',
        ],
      },
    ],
  },
  {
    id: 'aula-06-operadores-relacionais',
    slug: 'operadores-relacionais',
    module: MODULO_UNICO,
    title: 'Aula 06 — Operadores Relacionais',
    summary:
      'Compare valores com >, <, >=, <=, === e !==, conecte blocos e teste na forca.',
    duration: '20 min',
    sections: [
      {
        heading: 'Comparações Devolvem true ou false',
        kind: 'code',
        body: 'Rode `node aula-06.js` e veja cada resposta booleana.',
        code: `// Arquivo: aula-06.js
// Execute no terminal com: node aula-06.js

const nota = 7
console.log(nota >= 7)
console.log(nota > 7)
console.log(7 === "7")`,
        consolePreview: ['true', 'false', 'false'],
      },
      {
        heading: 'Verdadeiro ou Falso: ===',
        kind: 'tf',
        body: 'Teste sua atenção na comparação estrita.',
        tf: {
          statement: 'Em JavaScript, 10 === "10" devolve true.',
          isTrue: false,
          explanation: '=== exige mesmo tipo também: número 10 é diferente da string "10".',
        },
      },
      {
        heading: 'Blocos de Comparação',
        kind: 'blocks',
        body: 'Conecte os blocos para testar se `pontos >= 10`.',
        blocks: {
          instruction: 'Monte a expressão na ordem:',
          availableBlocks: ['10', 'pontos', '>='],
          correctSequence: ['pontos', '>=', '10'],
          jsPreview: 'pontos >= 10',
        },
      },
      {
        heading: 'Forca: Tipo Booleano',
        kind: 'hangman',
        body: 'Qual palavra representa o tipo lógico que só tem verdadeiro ou falso?',
        hangman: {
          word: 'BOOLEAN',
          clue: 'Tipo de dado com dois valores possiveis: true ou false',
          maxMistakes: 5,
        },
      },
      {
        heading: 'Não Misture = Com ===',
        kind: 'pitfall',
        body: 'Um `=` atribui valor; três `===` comparam igualdade sem forçar conversão de tipo.',
      },
    ],
  },
  {
    id: 'aula-07-operadores-logicos',
    slug: 'operadores-logicos',
    module: MODULO_UNICO,
    title: 'Aula 07 — Operadores Lógicos (&&, || e !)',
    summary:
      'Combine condições com E (&&), OU (||) e inverta com NÃO (!).',
    duration: '22 min',
    sections: [
      {
        heading: 'Regras Compostas no Terminal',
        kind: 'code',
        body: 'Rode `node aula-07.js` e veja quando `&&` e `||` viram `true` ou `false`.',
        code: `// Arquivo: aula-07.js
// Execute no terminal com: node aula-07.js

const temPasse = true
const bloqueado = false
console.log("Pode entrar:", temPasse && !bloqueado)
console.log("Regra OU:", false || temPasse)`,
        consolePreview: ['Pode entrar: true', 'Regra OU: true'],
      },
      {
        heading: 'Ficha Lógica',
        kind: 'chips',
        body: 'Escolha a ficha que significa **OU** lógico.',
        chips: {
          promptBefore: 'const libera = temVIP ',
          promptAfter: ' temConvite',
          choices: ['&&', '||', '!'],
          answer: '||',
          explanation: '|| exige apenas que uma das condições seja verdadeira.',
        },
      },
      {
        heading: 'Combine as Regras Lógicas',
        kind: 'match',
        body: 'Ligue cada operador lógico ao comportamento dele.',
        match: {
          instruction: 'Combine os pares:',
          pairs: [
            { left: '&&', right: 'Verdadeiro só se tudo for true' },
            { left: '||', right: 'Verdadeiro se pelo menos um for true' },
            { left: '!', right: 'Inverte true/false' },
          ],
        },
      },
      {
        heading: 'Complete a Lacuna',
        kind: 'fill',
        body: 'Qual operador exige que **ambas** as condições sejam verdadeiras?',
        fill: {
          promptBefore: 'const podeSeguir = temChave ',
          promptAfter: ' temSenha',
          answer: '&&',
          hint: 'Dois E comerciais',
        },
      },
    ],
  },
  {
    id: 'aula-08-expressoes-e-ordem-de-execucao',
    slug: 'expressoes-e-ordem-de-execucao',
    module: MODULO_UNICO,
    title: 'Aula 08 — Expressões e Ordem de Execução',
    summary:
      'Veja como parênteses mudam a conta, conecte blocos e acerte no quiz relâmpago.',
    duration: '24 min',
    sections: [
      {
        heading: 'Mesma Conta, Dois Resultados',
        kind: 'code',
        body: 'Rode `node aula-08.js` e compare sem e com parênteses.',
        code: `// Arquivo: aula-08.js
// Execute no terminal com: node aula-08.js

console.log("Sem parenteses:", 2 + 3 * 4)
console.log("Com parenteses:", (2 + 3) * 4)`,
        consolePreview: ['Sem parenteses: 14', 'Com parenteses: 20'],
      },
      {
        heading: 'Blocos Com Prioridade',
        kind: 'blocks',
        body: 'Encaixe os blocos para somar `2 + 3` antes de multiplicar por `4`.',
        blocks: {
          instruction: 'Monte a expressão com parênteses:',
          availableBlocks: ['* 4', '(2 + 3)'],
          correctSequence: ['(2 + 3)', '* 4'],
          jsPreview: '(2 + 3) * 4',
        },
      },
      {
        heading: 'Quiz: Precedência',
        kind: 'quiz',
        body: 'Multiplicação vem antes da soma quando não há parênteses.',
        quiz: {
          question: 'Qual é o valor de 2 + 3 * 4 no JavaScript?',
          options: ['20', '14', '24'],
          correctIndex: 1,
          explanation: '3 * 4 = 12 roda primeiro; depois 2 + 12 = 14.',
        },
      },
    ],
  },
  {
    id: 'aula-09-desafio-integrador-do-modulo',
    slug: 'desafio-integrador-do-modulo',
    module: MODULO_UNICO,
    title: 'Aula 09 — Fechamento: Integrando Tudo',
    summary:
      'Junte tudo em um programa completo e feche com um desafio final.',
    duration: '25 min',
    sections: [
      {
        heading: 'Programa Integrador no Terminal',
        kind: 'code',
        body: 'Rode `node aula-09.js Joao 8 10 0` no terminal.',
        code: `// Arquivo: aula-09.js
// Execute no terminal com: node aula-09.js Joao 8 10 0

const nome = process.argv[2] || "Aluno"
const n1 = Number(process.argv[3] || 7)
const n2 = Number(process.argv[4] || 7)
const faltas = Number(process.argv[5] || 0)

const media = (n1 + n2) / 2
const aprovado = media >= 7 && faltas <= 4
console.log(nome, "| media:", media, "| aprovado:", aprovado)`,
        consolePreview: ['Joao | media: 9 | aprovado: true'],
      },
      {
        heading: 'Desafio Final do Módulo',
        kind: 'challenge',
        body: 'Anote aqui quais valores de `n1`, `n2` e `faltas` deixam `aprovado` como `false` e explique por quê.',
        hints: [
          'aprovado exige media >= 7 E faltas <= 4.',
          'Basta a média ficar abaixo de 7 OU as faltas passarem de 4.',
        ],
      },
    ],
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug)
}
