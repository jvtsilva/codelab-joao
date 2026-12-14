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
const MODULO_CONDICIONAIS_E_REPETICAO =
  'Módulo 02 · Condicionais, Repetições e Teste de Mesa'
const MODULO_VETORES_E_FUNCOES =
  'Módulo 03 · Vetores, Matrizes e Funções'
const MODULO_RESOLUCAO_E_BOAS_PRATICAS =
  'Módulo 04 · Resolução de Problemas, Depuração e Boas Práticas'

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
  {
    id: 'aula-10-condicionais-if-else',
    slug: 'condicionais-if-else',
    module: MODULO_CONDICIONAIS_E_REPETICAO,
    title: 'Aula 10 — Condicionais e if / else',
    summary:
      'Tome decisões no código com if, else if e else, preveja saídas, cace bugs e monte blocos.',
    duration: '22 min',
    sections: [
      {
        heading: 'Desviando o Caminho Com if / else',
        kind: 'concept',
        body: 'Uma condicional avalia uma expressão booleana (`true` ou `false`). Se for `true`, executa o bloco do `if`; caso contrário, cai no `else if` ou no `else`.',
      },
      {
        heading: 'Decisão de Acesso no Terminal',
        kind: 'code',
        body: 'Salve como `aula-10.js` e rode `node aula-10.js 16` ou `node aula-10.js 20`.',
        code: `// Arquivo: aula-10.js
// Execute no terminal com: node aula-10.js 18

const idade = Number(process.argv[2] || 18)

if (idade >= 18) {
  console.log("Entrada liberada")
} else if (idade >= 14) {
  console.log("Entrada com acompanhante")
} else {
  console.log("Entrada nao permitida")
}`,
        consolePreview: ['Entrada liberada'],
      },
      {
        heading: 'Preveja o Ramo Executado',
        kind: 'predict',
        body: 'Veja qual mensagem aparece quando `pontos` vale `45`.',
        predict: {
          snippet: `const pontos = 45\nif (pontos >= 50) {\n  console.log("Ouro")\n} else {\n  console.log("Prata")\n}`,
          options: ['Ouro', 'Prata', 'Ouro e Prata'],
          correctIndex: 1,
          explanation: '45 >= 50 é false, então o programa pula o if e executa o else ("Prata").',
        },
      },
      {
        heading: 'Blocos de Condicional',
        kind: 'blocks',
        body: 'Encaixe os blocos para testar se `temperatura > 30`.',
        blocks: {
          instruction: 'Monte a condição na ordem:',
          availableBlocks: ['> 30', 'if (', 'temperatura', ')'],
          correctSequence: ['if (', 'temperatura', '> 30', ')'],
          jsPreview: 'if (temperatura > 30)',
        },
      },
      {
        heading: 'Caça ao Bug: Ponto e Vírgula no if',
        kind: 'bug',
        body: 'Clique na linha com bug lógico/sintático que faz o bloco rodar sempre.',
        bug: {
          lines: [
            'const logado = false',
            'if (logado === true); {',
            '  console.log("Bem-vindo")',
            '}',
          ],
          bugLineIndex: 1,
          explanation:
            'Colocar ; logo após if (...) encerra o if vazio; o bloco { console.log("Bem-vindo") } passa a rodar sempre.',
        },
      },
      {
        heading: 'Complete a Lacuna',
        kind: 'fill',
        body: 'Qual palavra-chave executa o caminho alternativo quando o `if` é falso?',
        fill: {
          promptBefore: 'if (ok) { rodar() } ',
          promptAfter: ' { parar() }',
          answer: 'else',
          hint: 'Palavra em inglês para "senão" (4 letras)',
        },
      },
    ],
  },
  {
    id: 'aula-11-switch-case',
    slug: 'switch-case',
    module: MODULO_CONDICIONAIS_E_REPETICAO,
    title: 'Aula 11 — Múltipla Escolha Com switch / case',
    summary:
      'Compare valores fixos com switch, case, break e default, e entenda o efeito fall-through.',
    duration: '20 min',
    sections: [
      {
        heading: 'Quando Usar switch / case',
        kind: 'concept',
        body: '`switch` compara um valor com vários `case` usando igualdade estrita (`===`). O `break` impede que a execução vaze para o próximo `case`.',
        hints: [
          'Sem `break`, o JS continua executando os `case` abaixo (fall-through).',
          '`default` funciona como o `else` final quando nenhum `case` bate.',
        ],
      },
      {
        heading: 'Menu de Comandos no Terminal',
        kind: 'code',
        body: 'Rode `node aula-11.js iniciar` no terminal.',
        code: `// Arquivo: aula-11.js
// Execute no terminal com: node aula-11.js iniciar

const comando = process.argv[2] || "ajuda"

switch (comando) {
  case "iniciar":
    console.log("Jogo iniciado")
    break
  case "pausar":
    console.log("Jogo pausado")
    break
  default:
    console.log("Comandos: iniciar | pausar")
}`,
        consolePreview: ['Jogo iniciado'],
      },
      {
        heading: 'Armadilha: Esquecer o break',
        kind: 'pitfall',
        body: 'Se você esquecer o `break` em um `case`, o JavaScript **não dá erro** — ele simplesmente continua rodando o próximo `case` até achar um `break` ou o fim do `switch`.',
      },
      {
        heading: 'Preveja Sem break',
        kind: 'predict',
        body: 'Veja o que acontece quando `opcao` é `"a"` e não há `break` no primeiro `case`.',
        predict: {
          snippet: `const opcao = "a"\nswitch (opcao) {\n  case "a":\n    console.log("A")\n  case "b":\n    console.log("B")\n    break\n}`,
          options: ['A', 'A e B', 'B'],
          correctIndex: 1,
          explanation: 'Sem break após "A", o fluxo cai no case "b", imprime "B" e só para no break.',
        },
      },
      {
        heading: 'Combine as Palavras do switch',
        kind: 'match',
        body: 'Ligue cada termo à sua função dentro de um `switch`.',
        match: {
          instruction: 'Conecte os pares:',
          pairs: [
            { left: 'case', right: 'Testa um valor específico' },
            { left: 'break', right: 'Sai do bloco switch' },
            { left: 'default', right: 'Ramo quando nenhum case combina' },
          ],
        },
      },
      {
        heading: 'Verdadeiro ou Falso: switch',
        kind: 'tf',
        body: 'Verifique se você pegou a regra do `default`.',
        tf: {
          statement: 'O bloco default só funciona se for colocado na última linha do switch.',
          isTrue: false,
          explanation: 'default pode aparecer em qualquer posição, embora colocá-lo no fim seja o mais comum.',
        },
      },
    ],
  },
  {
    id: 'aula-12-lacos-while-e-do-while',
    slug: 'lacos-while-e-do-while',
    module: MODULO_CONDICIONAIS_E_REPETICAO,
    title: 'Aula 12 — Repetições: while e do while',
    summary:
      'Repita blocos enquanto uma condição for verdadeira, evite loop infinito e compare while com do while.',
    duration: '24 min',
    sections: [
      {
        heading: 'Condição no Início vs. Condição no Fim',
        kind: 'concept',
        body: 'No `while`, a condição é testada **antes** de cada volta (pode rodar 0 vezes). No `do ... while`, o bloco roda **primeiro** e só depois testa a condição (roda pelo menos 1 vez).',
      },
      {
        heading: 'Contagem Regressiva e do while',
        kind: 'code',
        body: 'Rode `node aula-12.js` no terminal.',
        code: `// Arquivo: aula-12.js
// Execute no terminal com: node aula-12.js

let energia = 3
while (energia > 0) {
  console.log("Energia:", energia)
  energia = energia - 1
}

let tentativas = 0
do {
  tentativas++
  console.log("Tentativa:", tentativas)
} while (tentativas < 2)`,
        consolePreview: [
          'Energia: 3',
          'Energia: 2',
          'Energia: 1',
          'Tentativa: 1',
          'Tentativa: 2',
        ],
      },
      {
        heading: 'Cuidado Com o Loop Infinito',
        kind: 'pitfall',
        body: 'Se a condição do `while` nunca ficar `false` (por exemplo, esquecer de diminuir `energia` ou alterar a variável de controle), o programa trava em loop infinito.',
        hints: [
          'Toda estrutura de repetição precisa de algo que aproxime o fim.',
          'Teste mentalmente o valor da variável antes e depois de cada volta.',
        ],
      },
      {
        heading: 'Preveja o do while',
        kind: 'predict',
        body: 'Mesmo com `x = 10`, quantas vezes o bloco `do` executa?',
        predict: {
          snippet: `let x = 10\ndo {\n  console.log(x)\n} while (x < 5)`,
          options: ['0 vezes', '1 vez', '10 vezes'],
          correctIndex: 1,
          explanation: 'No do...while, o corpo roda uma vez antes de x < 5 ser avaliado como false.',
        },
      },
      {
        heading: 'Ficha do Laço',
        kind: 'chips',
        body: 'Escolha qual estrutura garante pelo menos **uma** execução antes de checar a condição.',
        chips: {
          promptBefore: 'Use ',
          promptAfter: ' quando precisar executar ao menos uma vez.',
          choices: ['do ... while', 'while', 'switch'],
          answer: 'do ... while',
          explanation: 'do { ... } while (condicao) testa a condição apenas ao final da primeira passagem.',
        },
      },
      {
        heading: 'Forca da Repetição',
        kind: 'hangman',
        body: 'Descubra a palavra-chave em inglês que significa "enquanto" nos laços.',
        hangman: {
          word: 'WHILE',
          clue: 'Estrutura de repeticao baseada em uma condicao (5 letras)',
          maxMistakes: 5,
        },
      },
    ],
  },
  {
    id: 'aula-13-laco-for',
    slug: 'laco-for',
    module: MODULO_CONDICIONAIS_E_REPETICAO,
    title: 'Aula 13 — Estrutura de Repetição for',
    summary:
      'Controle início, condição e passo em uma única linha com for, ordene partes e cace bugs.',
    duration: '22 min',
    sections: [
      {
        heading: 'Os Três Pilares do for',
        kind: 'concept',
        body: 'O `for (inicializacao; condicao; passo)` reúne onde começa, até quando repete e como avança a cada volta. É ideal quando você sabe quantas vezes quer repetir.',
      },
      {
        heading: 'Tabuada Simples no Terminal',
        kind: 'code',
        body: 'Rode `node aula-13.js 5` para ver a tabuada do 5.',
        code: `// Arquivo: aula-13.js
// Execute no terminal com: node aula-13.js 5

const base = Number(process.argv[2] || 5)

for (let i = 1; i <= 3; i++) {
  console.log(base + " x " + i + " = " + base * i)
}`,
        consolePreview: ['5 x 1 = 5', '5 x 2 = 10', '5 x 3 = 15'],
      },
      {
        heading: 'Ordene as Partes do for',
        kind: 'order',
        body: 'Coloque na ordem em que o `for` processa cada etapa.',
        order: {
          instruction: 'Ordene de 1 a 3:',
          steps: [
            'Executa o passo (ex.: i++)',
            'Inicializa o contador (ex.: let i = 0)',
            'Verifica a condicao (ex.: i < 3)',
          ],
        },
      },
      {
        heading: 'Caça ao Bug: Condição Impossível',
        kind: 'bug',
        body: 'Clique na linha que impede o laço `for` de rodar.',
        bug: {
          lines: [
            'let soma = 0',
            'for (let i = 10; i < 5; i++) {',
            '  soma += i',
            '}',
            'console.log(soma)',
          ],
          bugLineIndex: 1,
          explanation:
            'i começa em 10 e a condição exige i < 5; como 10 < 5 já é false de cara, o laço nem começa.',
        },
      },
      {
        heading: 'Complete a Lacuna',
        kind: 'fill',
        body: 'Qual incremento soma 1 ao contador `i`?',
        fill: {
          promptBefore: 'for (let i = 0; i < 5; ',
          promptAfter: ') {}',
          answer: 'i++',
          hint: 'Variável i seguida de dois sinais de mais',
        },
      },
      {
        heading: 'Quiz: Quantas Voltas?',
        kind: 'quiz',
        body: 'Conte com calma do `0` até `i < 4`.',
        quiz: {
          question: 'Quantas vezes o console.log roda em: for (let i = 0; i < 4; i++) { console.log(i) }?',
          options: ['3 vezes', '4 vezes', '5 vezes'],
          correctIndex: 1,
          explanation: 'i assume 0, 1, 2 e 3 (4 valores); quando vira 4, 4 < 4 é false e o laço para.',
        },
      },
    ],
  },
  {
    id: 'aula-14-contadores-e-acumuladores',
    slug: 'contadores-e-acumuladores',
    module: MODULO_CONDICIONAIS_E_REPETICAO,
    title: 'Aula 14 — Contadores e Acumuladores',
    summary:
      'Diferencie contar ocorrências (contador) de somar valores (acumulador) com exemplos, quiz e caça-palavra.',
    duration: '22 min',
    sections: [
      {
        heading: 'Contar vs. Acumular',
        kind: 'concept',
        body: 'Um **contador** geralmente soma `1` a cada ocorrência (`qtd++`). Um **acumulador** soma valores variáveis (`total += preco`) para construir um montante ou soma.',
      },
      {
        heading: 'Contador de Pares e Acumulador de Pontos',
        kind: 'code',
        body: 'Rode `node aula-14.js` no terminal.',
        code: `// Arquivo: aula-14.js
// Execute no terminal com: node aula-14.js

let pares = 0
let totalPontos = 0

for (let n = 1; n <= 6; n++) {
  if (n % 2 === 0) {
    pares++
    totalPontos += n * 10
  }
}

console.log("Quantidade de pares:", pares)
console.log("Total acumulado:", totalPontos)`,
        consolePreview: ['Quantidade de pares: 3', 'Total acumulado: 120'],
      },
      {
        heading: 'Combine Contador e Acumulador',
        kind: 'match',
        body: 'Associe cada expressão ao comportamento correto.',
        match: {
          instruction: 'Ligue os pares:',
          pairs: [
            { left: 'acertos++', right: 'Conta +1 acerto' },
            { left: 'soma += valor', right: 'Acumula valores no total' },
            { left: 'let total = 0', right: 'Valor inicial neutro para soma' },
          ],
        },
      },
      {
        heading: 'Preveja o Acumulador',
        kind: 'predict',
        body: 'Qual será o valor final de `caixa`?',
        predict: {
          snippet: `let caixa = 10\nfor (let i = 1; i <= 3; i++) {\n  caixa += 5\n}\nconsole.log(caixa)`,
          options: ['15', '25', '30'],
          correctIndex: 1,
          explanation: 'Começa em 10 e soma 5 três vezes: 10 + 5 + 5 + 5 = 25.',
        },
      },
      {
        heading: 'Caça-Palavra: Controle de Laço',
        kind: 'wordsearch',
        body: 'Encontre CONTADOR, SOMA e LAÇO na grade.',
        wordsearch: {
          targets: ['CONTADOR', 'SOMA', 'LACO'],
          grid: [
            ['C', 'O', 'N', 'T', 'A', 'D', 'O', 'R'],
            ['L', 'A', 'C', 'O', 'X', 'Z', 'W', 'Q'],
            ['S', 'O', 'M', 'A', 'P', 'L', 'K', 'J'],
            ['T', 'R', 'E', 'S', 'O', 'M', 'A', 'N'],
            ['L', 'A', 'C', 'O', 'T', 'R', 'E', 'S'],
            ['C', 'O', 'N', 'T', 'A', 'D', 'O', 'R'],
            ['M', 'N', 'B', 'V', 'C', 'X', 'Z', 'L'],
            ['S', 'O', 'M', 'A', 'L', 'A', 'C', 'O'],
          ],
        },
      },
      {
        heading: 'Desafio: Média de Números',
        kind: 'challenge',
        body: 'Escreva a lógica para calcular a média de 4 números usando um acumulador (`soma`) e dividindo pela quantidade (`4`).',
        hints: [
          'Inicialize `let soma = 0` antes do laço.',
          'Ao final, `const media = soma / 4`.',
        ],
      },
    ],
  },
  {
    id: 'aula-15-validacao-de-entrada',
    slug: 'validacao-de-entrada',
    module: MODULO_CONDICIONAIS_E_REPETICAO,
    title: 'Aula 15 — Validação de Entrada',
    summary:
      'Filtre dados inválidos, NaN ou fora da faixa antes de calcular, com condicionais, laços e caça-bug.',
    duration: '22 min',
    sections: [
      {
        heading: 'Nunca Confie Cegamente na Entrada',
        kind: 'concept',
        body: 'Usuários digitam texto vazio, números negativos ou `NaN`. Validar a entrada com `if` ou repetir a leitura com `while` evita cálculos quebrados.',
      },
      {
        heading: 'Validando Idade e Nota no Terminal',
        kind: 'code',
        body: 'Rode `node aula-15.js 8.5` ou `node aula-15.js -2`.',
        code: `// Arquivo: aula-15.js
// Execute no terminal com: node aula-15.js 8.5

const raw = process.argv[2]
const nota = Number(raw)

if (raw === undefined || raw.trim() === "" || Number.isNaN(nota)) {
  console.log("Erro: informe um numero valido")
} else if (nota < 0 || nota > 10) {
  console.log("Erro: a nota deve estar entre 0 e 10")
} else {
  console.log("Nota valida:", nota)
}`,
        consolePreview: ['Nota valida: 8.5'],
      },
      {
        heading: 'Verdadeiro ou Falso: Number.isNaN',
        kind: 'tf',
        body: 'Teste como checar se a conversão para número falhou.',
        tf: {
          statement: 'Number("abc") produz NaN, e Number.isNaN(Number("abc")) retorna true.',
          isTrue: true,
          explanation: 'Converter "abc" com Number() resulta em NaN (Not-a-Number), detectado por Number.isNaN().',
        },
      },
      {
        heading: 'Caça ao Bug: Faixa Inválida',
        kind: 'bug',
        body: 'Clique na linha onde a condição de intervalo está invertida.',
        bug: {
          lines: [
            'const quantidade = -3',
            'if (quantidade > 0 && quantidade < 0) {',
            '  console.log("Quantidade invalida")',
            '}',
          ],
          bugLineIndex: 1,
          explanation:
            'Um número não pode ser maior que 0 E menor que 0 ao mesmo tempo; para validar invalidez, use quantidade <= 0.',
        },
      },
      {
        heading: 'Ficha de Validação',
        kind: 'chips',
        body: 'Escolha qual verificação barra valores negativos.',
        chips: {
          promptBefore: 'if (valor ',
          promptAfter: ') { console.log("Invalido") }',
          choices: ['< 0', '> 0', '=== 0'],
          answer: '< 0',
          explanation: 'valor < 0 identifica qualquer número negativo.',
        },
      },
    ],
  },
  {
    id: 'aula-16-teste-de-mesa',
    slug: 'teste-de-mesa',
    module: MODULO_CONDICIONAIS_E_REPETICAO,
    title: 'Aula 16 — Teste de Mesa (Dry Run)',
    summary:
      'Simule variáveis linha a linha no papel ou na cabeça para achar bugs antes de rodar o código.',
    duration: '25 min',
    sections: [
      {
        heading: 'O Que É Teste de Mesa',
        kind: 'concept',
        body: 'Teste de mesa é acompanhar **cada variável** (linha por linha, iteração por iteração) anotando seu valor real. É a forma mais rápida de descobrir por que um algoritmo errou.',
      },
      {
        heading: 'Rastreando Variáveis Passo a Passo',
        kind: 'code',
        body: 'Rode `node aula-16.js` e compare com a tabela mental de cada volta.',
        code: `// Arquivo: aula-16.js
// Execute no terminal com: node aula-16.js

let x = 2
let acc = 1

for (let passo = 1; passo <= 3; passo++) {
  acc = acc + x
  x = x + 1
}

console.log("x final:", x)
console.log("acc final:", acc)`,
        consolePreview: ['x final: 5', 'acc final: 10'],
      },
      {
        heading: 'Preveja o Teste de Mesa',
        kind: 'predict',
        body: 'Faça o teste de mesa da 1ª e 2ª volta: qual é o valor de `resultado` ao final?',
        predict: {
          snippet: `let resultado = 0\nlet i = 1\nwhile (i <= 2) {\n  resultado += i * 2\n  i++\n}\nconsole.log(resultado)`,
          options: ['4', '6', '8'],
          correctIndex: 1,
          explanation: 'Volta 1 (i=1): resultado = 0 + 2 = 2, i vira 2. Volta 2 (i=2): resultado = 2 + 4 = 6, i vira 3.',
        },
      },
      {
        heading: 'Ordene o Teste de Mesa',
        kind: 'order',
        body: 'Coloque as etapas de um bom teste de mesa na ordem prática.',
        order: {
          instruction: 'Ordene os passos:',
          steps: [
            'Atualizar o valor da variavel modificada na linha',
            'Anotar os valores iniciais de cada variavel',
            'Checar a condicao antes de entrar ou repetir o bloco',
          ],
        },
      },
      {
        heading: 'Desafio Final do Bloco 2: Teste de Mesa Completo',
        kind: 'challenge',
        body: 'Monte uma tabela de teste de mesa com as colunas `passo`, `i`, `total` para `let total = 0; for (let i = 1; i <= 4; i += 2) { total += i }` e diga o valor final de `total`.',
        hints: [
          'Na 1ª volta, `i = 1` -> `total` vira `1`; próximo `i` é `1 + 2 = 3`.',
          'Na 2ª volta, `i = 3` -> `total` vira `1 + 3 = 4`; próximo `i` é `5` (sai do laço).',
        ],
      },
    ],
  },
  {
    id: 'aula-17-vetores-e-matrizes',
    slug: 'vetores-e-matrizes',
    module: MODULO_VETORES_E_FUNCOES,
    title: 'Aula 17 — Vetores e Matrizes',
    summary:
      'Guarde listas ordenadas em arrays e tabelas bidimensionais em matrizes, com índices a partir de 0.',
    duration: '22 min',
    sections: [
      {
        heading: 'Listas (Vetores) e Tabelas (Matrizes)',
        kind: 'concept',
        body: 'Um vetor (`Array`) guarda vários valores numa mesma sequência indexada a partir de `0`. Uma matriz é um vetor de vetores (`grade[linha][coluna]`), ideal para tabuleiros e grelhas.',
      },
      {
        heading: 'Vetor e Matriz no Node',
        kind: 'code',
        body: 'Guarda como `aula-17.js` e executa `node aula-17.js` no terminal.',
        code: `// Ficheiro: aula-17.js
// Executa no terminal com: node aula-17.js

const notas = [8, 9, 7]
const grelha = [
  ["A", "B"],
  ["C", "D"]
]

console.log("Primeira nota:", notas[0])
console.log("Linha 1, Coluna 0:", grelha[1][0])`,
        consolePreview: ['Primeira nota: 8', 'Linha 1, Coluna 0: C'],
      },
      {
        heading: 'Preveja o Índice',
        kind: 'predict',
        body: 'Lembra-te de que o primeiro elemento está no índice `0`.',
        predict: {
          snippet: `const frutas = ["maca", "pera", "uva"]\nconsole.log(frutas[1])`,
          options: ['"maca"', '"pera"', '"uva"'],
          correctIndex: 1,
          explanation: 'O índice 0 é "maca", o índice 1 é "pera" e o índice 2 é "uva".',
        },
      },
      {
        heading: 'Ficha de Matriz',
        kind: 'chips',
        body: 'Escolhe como aceder à segunda linha e segunda coluna de `matriz`.',
        chips: {
          promptBefore: 'const valor = matriz',
          promptAfter: '',
          choices: ['[1][1]', '[2][2]', '(1, 1)'],
          answer: '[1][1]',
          explanation: 'Como os índices começam em 0, a segunda posição é sempre o índice 1.',
        },
      },
      {
        heading: 'Caça ao Bug: Índice Fora do Limite',
        kind: 'bug',
        body: 'Clica na linha que tenta ler além do último índice do vetor.',
        bug: {
          lines: [
            'const cores = ["azul", "verde"]',
            'console.log(cores[0])',
            'console.log(cores[2])',
          ],
          bugLineIndex: 2,
          explanation: 'Um vetor com 2 elementos tem índices 0 e 1; cores[2] devolve undefined.',
        },
      },
    ],
  },
  {
    id: 'aula-18-percorrer-buscar-e-ordenar-listas',
    slug: 'percorrer-buscar-e-ordenar-listas',
    module: MODULO_VETORES_E_FUNCOES,
    title: 'Aula 18 — Percorrer, Buscar e Ordenar Listas',
    summary:
      'Itera sobre elementos com laços, localiza itens e aplica ordenação básica em vetores.',
    duration: '25 min',
    sections: [
      {
        heading: 'Percorrer, Buscar e Ordenar',
        kind: 'concept',
        body: 'Percorrer uma lista visita cada posição (`0` até `lista.length - 1`). Buscar verifica se algum item atende a uma condição, e ordenar reorganiza os valores (por exemplo, do menor para o maior).',
      },
      {
        heading: 'Busca e Ordenação Simples no Terminal',
        kind: 'code',
        body: 'Executa `node aula-18.js` no terminal.',
        code: `// Ficheiro: aula-18.js
// Executa no terminal com: node aula-18.js

const numeros = [30, 10, 20]
let encontrouVinte = false

for (let i = 0; i < numeros.length; i++) {
  if (numeros[i] === 20) {
    encontrouVinte = true
  }
}

const ordenados = [...numeros].sort((a, b) => a - b)
console.log("Encontrou 20:", encontrouVinte)
console.log("Ordenados:", ordenados)`,
        consolePreview: ['Encontrou 20: true', 'Ordenados: [ 10, 20, 30 ]'],
      },
      {
        heading: 'Verdadeiro ou Falso: length',
        kind: 'tf',
        body: 'Testa o limite superior ao percorrer um vetor com `i < lista.length`.',
        tf: {
          statement: 'Se um vetor tem 4 itens, o último índice válido é 4.',
          isTrue: false,
          explanation: 'Com 4 itens, os índices válidos vão de 0 a 3; usar i <= 4 passa do fim do vetor.',
        },
      },
      {
        heading: 'Combine as Operações em Listas',
        kind: 'match',
        body: 'Liga cada ação à sua finalidade numa lista.',
        match: {
          instruction: 'Associa os pares:',
          pairs: [
            { left: 'Percorrer', right: 'Visitar cada elemento da lista' },
            { left: 'Buscar', right: 'Encontrar um valor ou posição específica' },
            { left: 'Ordenar', right: 'Organizar itens em sequência crescente ou decrescente' },
          ],
        },
      },
      {
        heading: 'Preveja a Ordenação',
        kind: 'predict',
        body: 'Qual será o primeiro número após ordenar em ordem crescente?',
        predict: {
          snippet: `const valores = [15, 3, 9]\nvalores.sort((a, b) => a - b)\nconsole.log(valores[0])`,
          options: ['15', '3', '9'],
          correctIndex: 1,
          explanation: 'Em ordem crescente (a - b), o menor valor (3) fica na posição 0.',
        },
      },
    ],
  },
  {
    id: 'aula-19-funcoes-parametros-e-retorno',
    slug: 'funcoes-parametros-e-retorno',
    module: MODULO_VETORES_E_FUNCOES,
    title: 'Aula 19 — Funções, Parâmetros e Retorno',
    summary:
      'Cria blocos reutilizáveis com parâmetros de entrada e devolve resultados com return.',
    duration: '24 min',
    sections: [
      {
        heading: 'Parâmetros Recebem, return Devolve',
        kind: 'concept',
        body: 'Uma função agrupa passos com um nome. Os **parâmetros** recebem dados quando a função é chamada, e o `return` devolve um valor para quem chamou.',
      },
      {
        heading: 'Função Com Parâmetros e Retorno',
        kind: 'code',
        body: 'Executa `node aula-19.js` no terminal.',
        code: `// Ficheiro: aula-19.js
// Executa no terminal com: node aula-19.js

function calcularDobro(numero) {
  return numero * 2
}

const resultado = calcularDobro(7)
console.log("Dobro de 7:", resultado)`,
        consolePreview: ['Dobro de 7: 14'],
      },
      {
        heading: 'Preveja o Retorno',
        kind: 'predict',
        body: 'Observa o que a função soma e devolve.',
        predict: {
          snippet: `function somar(a, b) {\n  return a + b\n}\nconsole.log(somar(4, 6))`,
          options: ['10', '46', 'undefined'],
          correctIndex: 0,
          explanation: '4 + 6 é 10, e return devolve esse número.',
        },
      },
      {
        heading: 'Complete a Lacuna',
        kind: 'fill',
        body: 'Qual palavra-chave devolve um valor de dentro de uma função?',
        fill: {
          promptBefore: 'function quadrado(x) { ',
          promptAfter: ' x * x }',
          answer: 'return',
          hint: 'Palavra em inglês para "retornar" (6 letras)',
        },
      },
      {
        heading: 'Quiz: Sem return',
        kind: 'quiz',
        body: 'O que acontece quando uma função não tem `return` explícito?',
        quiz: {
          question: 'O que acontece quando uma função não tem `return` explícito?',
          options: [
            'Dá erro de compilação',
            'Retorna undefined por padrão',
            'Retorna 0 automaticamente',
          ],
          correctIndex: 1,
          explanation: 'Quando não há return com valor, a função devolve undefined.',
        },
      },
    ],
  },
  {
    id: 'aula-20-escopo-e-modularizacao',
    slug: 'escopo-e-modularizacao',
    module: MODULO_VETORES_E_FUNCOES,
    title: 'Aula 20 — Escopo de Variáveis e Modularização',
    summary:
      'Entende onde as variáveis existem (escopo) e divide programas em funções pequenas e claras.',
    duration: '24 min',
    sections: [
      {
        heading: 'Escopo e Modularização',
        kind: 'concept',
        body: '**Escopo** define onde uma variável é visível (por exemplo, dentro de um bloco `{}` ou função). **Modularização** é dividir um problema grande em funções menores com responsabilidades claras.',
      },
      {
        heading: 'Funções Pequenas e Escopo Local',
        kind: 'code',
        body: 'Executa `node aula-20.js` no terminal.',
        code: `// Ficheiro: aula-20.js
// Executa no terminal com: node aula-20.js

function calcularMedia(n1, n2) {
  const media = (n1 + n2) / 2
  return media
}

function classificarMedia(media) {
  return media >= 7 ? "Aprovado" : "Recuperacao"
}

const m = calcularMedia(8, 6)
console.log("Media:", m, "-", classificarMedia(m))`,
        consolePreview: ['Media: 7 - Aprovado'],
      },
      {
        heading: 'Caça ao Bug: Variável Fora do Escopo',
        kind: 'bug',
        body: 'Clica na linha que tenta usar uma variável criada apenas dentro do `if`.',
        bug: {
          lines: [
            'if (true) {',
            '  const mensagem = "Dentro do bloco"',
            '}',
            'console.log(mensagem)',
          ],
          bugLineIndex: 3,
          explanation: 'const declarada dentro de {} tem escopo de bloco e não existe fora dele.',
        },
      },
      {
        heading: 'Ordene a Modularização',
        kind: 'order',
        body: 'Ordena os passos para modularizar uma tarefa complexa.',
        order: {
          instruction: 'Coloca de 1 a 3:',
          steps: [
            'Combinar as funcoes num fluxo principal simples',
            'Separar o problema em pequenas tarefas',
            'Criar uma funcao focada para cada tarefa',
          ],
        },
      },
      {
        heading: 'Desafio Final do Bloco 3',
        kind: 'challenge',
        body: 'Escreve duas funções: uma para somar os elementos de um vetor e outra para dizer se o total passou de uma meta.',
        hints: [
          'Usa um acumulador `let soma = 0` dentro da função que percorre o vetor.',
          'Passa o resultado dessa função como parâmetro para a segunda função.',
        ],
      },
    ],
  },
  {
    id: 'aula-21-decomposicao-padroes-e-fluxogramas',
    slug: 'decomposicao-padroes-e-fluxogramas',
    module: MODULO_RESOLUCAO_E_BOAS_PRATICAS,
    title: 'Aula 21 — Decomposição, Padrões e Fluxogramas',
    summary:
      'Quebre problemas em partes menores, reconheça padrões repetidos e visualize o fluxo de decisões.',
    duration: '20 min',
    sections: [
      {
        heading: 'Pensamento Lógico: Decompor e Reconhecer Padrões',
        kind: 'concept',
        body: 'Diante de um problema grande, **decompor** é parti-lo em subproblemas simples. **Reconhecer padrões** é notar repetições de estrutura (como validar entrada, somar lista ou decidir por faixa) para reutilizar o que já funciona.',
        hints: [
          'Se dois trechos fazem quase a mesma coisa com valores diferentes, há um padrão ali.',
          'Fluxogramas ajudam a enxergar início, decisões (losango) e fim antes de escrever código.',
        ],
      },
      {
        heading: 'Fluxo de Decisão e Padrão em Código',
        kind: 'code',
        body: 'Salve como `aula-21.js` e rode `node aula-21.js 120` no terminal.',
        code: `// Arquivo: aula-21.js
// Execute no terminal com: node aula-21.js 120

// Fluxo: [Entrada: valor] -> [valor >= 100?] --sim--> desconto 10%
//                                       --nao--> sem desconto

const valor = Number(process.argv[2] || 120)
const desconto = valor >= 100 ? valor * 0.1 : 0
const final = valor - desconto

console.log("Valor final:", final)`,
        consolePreview: ['Valor final: 108'],
      },
      {
        heading: 'Combine os Pilares da Resolução',
        kind: 'match',
        body: 'Ligue cada conceito ao seu papel na resolução de problemas.',
        match: {
          instruction: 'Conecte os pares:',
          pairs: [
            { left: 'Decomposição', right: 'Dividir o problema em partes menores' },
            { left: 'Reconhecer padrões', right: 'Identificar repetições e estruturas comuns' },
            { left: 'Fluxograma', right: 'Representar visualmente o fluxo e decisões' },
          ],
        },
      },
      {
        heading: 'Ordene a Resolução de um Problema',
        kind: 'order',
        body: 'Coloque os passos iniciais para atacar um problema com calma.',
        order: {
          instruction: 'Ordene de 1 a 3:',
          steps: [
            'Escrever e testar cada parte pequena',
            'Entender entrada, saida e regra do problema',
            'Quebrar em subproblemas e mapear o fluxo',
          ],
        },
      },
    ],
  },
  {
    id: 'aula-22-depuracao-e-erros-comuns',
    slug: 'depuracao-e-erros-comuns',
    module: MODULO_RESOLUCAO_E_BOAS_PRATICAS,
    title: 'Aula 22 — Depuração e Erros Comuns',
    summary:
      'Investigue bugs com método, evite erros recorrentes e use logs cirúrgicos para achar a causa real.',
    duration: '22 min',
    sections: [
      {
        heading: 'Como Depurar Sem Chutar',
        kind: 'concept',
        body: '**Depurar (debug)** é levantar uma hipótese sobre onde o comportamento diverge do esperado e checar o valor real das variáveis naquele ponto, em vez de sair mudando linhas às cegas.',
      },
      {
        heading: 'Rastreando o Valor Real Com console.log',
        kind: 'code',
        body: 'Rode `node aula-22.js` e veja como conferir valores intermediários.',
        code: `// Arquivo: aula-22.js
// Execute no terminal com: node aula-22.js

const precos = [20, 30, 50]
let subtotal = 0

for (let i = 0; i < precos.length; i++) {
  subtotal += precos[i]
  console.log("Passo", i, "| subtotal parcial:", subtotal)
}

console.log("Subtotal final:", subtotal)`,
        consolePreview: [
          'Passo 0 | subtotal parcial: 20',
          'Passo 1 | subtotal parcial: 50',
          'Passo 2 | subtotal parcial: 100',
          'Subtotal final: 100',
        ],
      },
      {
        heading: 'Erros Comuns em Laços e Condições',
        kind: 'pitfall',
        body: 'Os erros mais frequentes são trocar `===` por `=`, estourar limite de índice (`<= array.length` em vez de `< array.length`), esquecer `break` no `switch` ou não atualizar a variável do `while`.',
      },
      {
        heading: 'Caça ao Bug: Condição Que Nunca Fecha',
        kind: 'bug',
        body: 'Clique na linha que causa o erro lógico no laço.',
        bug: {
          lines: [
            'let restantes = 3',
            'while (restantes > 0) {',
            '  console.log("Restam:", restantes)',
            '}',
          ],
          bugLineIndex: 1,
          explanation:
            'A variável restantes nunca diminui dentro do while, então restantes > 0 continua verdadeiro e o laço não encerra.',
        },
      },
      {
        heading: 'Verdadeiro ou Falso: Depuração',
        kind: 'tf',
        body: 'Teste sua postura ao encontrar um bug.',
        tf: {
          statement: 'Depurar significa isolar onde o estado diverge do esperado e testar a hipótese.',
          isTrue: true,
          explanation: 'Inspecionar variáveis e isolar o trecho reduz o erro com precisão.',
        },
      },
    ],
  },
  {
    id: 'aula-23-boas-praticas-clareza-e-desafios',
    slug: 'boas-praticas-clareza-e-desafios',
    module: MODULO_RESOLUCAO_E_BOAS_PRATICAS,
    title: 'Aula 23 — Boas Práticas, Clareza e Prática',
    summary:
      'Escreva código legível com bons nomes e funções curtas, e siga para a página de desafios.',
    duration: '18 min',
    sections: [
      {
        heading: 'Clareza no Código e Boas Práticas',
        kind: 'concept',
        body: 'Código bom não é o mais complicado — é o mais fácil de ler depois. Use **nomes que explicam o propósito** (`totalCarrinho`, `ehPar`), evite duplicar lógica e mantenha cada função focada em uma única tarefa.',
      },
      {
        heading: 'Antes e Depois: Código Claro',
        kind: 'code',
        body: 'Rode `node aula-23.js` e compare a leitura.',
        code: `// Arquivo: aula-23.js
// Execute no terminal com: node aula-23.js

function calcularDesconto(preco, percentual) {
  if (preco <= 0 || percentual <= 0) return 0
  return preco * (percentual / 100)
}

const precoItem = 80
const desconto = calcularDesconto(precoItem, 15)
console.log("Pagar:", precoItem - desconto)`,
        consolePreview: ['Pagar: 68'],
      },
      {
        heading: 'Ficha de Clareza',
        kind: 'chips',
        body: 'Escolha o nome de variável mais claro para guardar se um número é par.',
        chips: {
          promptBefore: 'const ',
          promptAfter: ' = numero % 2 === 0',
          choices: ['ehPar', 'x1', 'temp'],
          answer: 'ehPar',
          explanation: 'ehPar deixa claro o significado booleano da expressão logo na leitura.',
        },
      },
      {
        heading: 'Prática na Página de Desafios',
        kind: 'challenge',
        body: 'Agora que você fechou os 4 módulos, vá para a **página de desafios** do Codelab para resolver problemas completos aplicando decomposição, laços, vetores e funções.',
        hints: [
          'Leia o enunciado inteiro e separe entrada, regras e saída antes de codar.',
          'Teste casos comuns e casos de borda (zero, vazio, limite) antes de finalizar.',
        ],
      },
    ],
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug)
}
