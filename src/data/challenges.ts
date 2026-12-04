export type ChallengeDifficulty = 'Iniciante' | 'Intermediário'

export interface ChallengeTestCase {
  label: string
  args: unknown[]
  expected: unknown
}

export interface JsChallenge {
  slug: string
  number: number
  title: string
  difficulty: ChallengeDifficulty
  topic: string
  summary: string
  statement: string
  functionName: string
  starterCode: string
  hint: string
  testCases: ChallengeTestCase[]
}

export const JS_CHALLENGES: JsChallenge[] = [
  {
    slug: 'par-ou-impar',
    number: 1,
    title: 'Par ou Ímpar',
    difficulty: 'Iniciante',
    topic: 'Condicionais e Operadores',
    summary: 'Identifique se um número inteiro é par ou ímpar.',
    statement:
      'Implemente a função `parOuImpar(numero)` que recebe um número inteiro e retorna `"par"` se ele for divisível por 2 ou `"ímpar"` caso contrário.',
    functionName: 'parOuImpar',
    starterCode: `function parOuImpar(numero) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Use o operador de resto da divisão (%) com 2: numero % 2 === 0.',
    testCases: [
      { label: 'Número par positivo', args: [4], expected: 'par' },
      { label: 'Número ímpar positivo', args: [7], expected: 'ímpar' },
      { label: 'Zero', args: [0], expected: 'par' },
      { label: 'Número negativo ímpar', args: [-3], expected: 'ímpar' },
    ],
  },
  {
    slug: 'maior-numero',
    number: 2,
    title: 'Maior Número do Array',
    difficulty: 'Iniciante',
    topic: 'Arrays e Laços',
    summary: 'Encontre o maior valor dentro de uma lista de números.',
    statement:
      'Implemente a função `maiorNumero(numeros)` que recebe um array não vazio de números e retorna o maior valor encontrado.',
    functionName: 'maiorNumero',
    starterCode: `function maiorNumero(numeros) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Comece assumindo que o maior é `numeros[0]` e compare com os demais elementos.',
    testCases: [
      { label: 'Números positivos variados', args: [[10, 45, 3, 99, 21]], expected: 99 },
      { label: 'Array com um elemento', args: [[12]], expected: 12 },
      { label: 'Números negativos', args: [[-15, -4, -30, -1]], expected: -1 },
    ],
  },
  {
    slug: 'contar-vogais',
    number: 3,
    title: 'Contador de Vogais',
    difficulty: 'Iniciante',
    topic: 'Strings e Loops',
    summary: 'Conte quantas vogais existem em um texto, ignorando maiúsculas.',
    statement:
      'Implemente a função `contarVogais(texto)` que retorna a quantidade total de vogais (`a`, `e`, `i`, `o`, `u`) presentes em `texto`, sem diferenciar maiúsculas de minúsculas.',
    functionName: 'contarVogais',
    starterCode: `function contarVogais(texto) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Converta o texto para minúsculas com `.toLowerCase()` antes de verificar cada caractere.',
    testCases: [
      { label: 'Palavra simples', args: ['javascript'], expected: 3 },
      { label: 'Texto com maiúsculas e espaços', args: ['Codelab Joao'], expected: 6 },
      { label: 'Sem vogais', args: ['bcdfg'], expected: 0 },
      { label: 'Texto vazio', args: [''], expected: 0 },
    ],
  },
  {
    slug: 'calcular-media',
    number: 4,
    title: 'Média de Notas',
    difficulty: 'Iniciante',
    topic: 'Acumulação e Divisão',
    summary: 'Calcule a média aritmética de uma lista de notas.',
    statement:
      'Implemente a função `calcularMedia(notas)` que recebe um array de números e retorna a média deles. Se o array estiver vazio, retorne `0`.',
    functionName: 'calcularMedia',
    starterCode: `function calcularMedia(notas) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Some todos os valores com um laço e divida pelo tamanho do array (`notas.length`), verificando antes se `notas.length === 0`.',
    testCases: [
      { label: 'Três notas inteiras', args: [[8, 7, 9]], expected: 8 },
      { label: 'Notas com decimais', args: [[6, 8]], expected: 7 },
      { label: 'Array vazio', args: [[]], expected: 0 },
    ],
  },
  {
    slug: 'contar-ocorrencias',
    number: 5,
    title: 'Contar Ocorrências na Lista',
    difficulty: 'Iniciante',
    topic: 'Arrays e Comparação',
    summary: 'Descubra quantas vezes um valor específico aparece em um array.',
    statement:
      'Implemente a função `contarOcorrencias(itens, alvo)` que retorna quantas vezes `alvo` aparece exatamente (`===`) dentro de `itens`.',
    functionName: 'contarOcorrencias',
    starterCode: `function contarOcorrencias(itens, alvo) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Crie um contador começando em `0` e incremente toda vez que `item === alvo`.',
    testCases: [
      { label: 'Valor repetido várias vezes', args: [['js', 'html', 'js', 'css', 'js'], 'js'], expected: 3 },
      { label: 'Valor aparece uma vez', args: [[1, 2, 3, 4], 3], expected: 1 },
      { label: 'Valor ausente', args: [['a', 'b'], 'z'], expected: 0 },
    ],
  },
  {
    slug: 'classificar-nota',
    number: 6,
    title: 'Classificador de Nota',
    difficulty: 'Iniciante',
    topic: 'Condicionais encadeadas',
    summary: 'Converta uma nota numérica na situação do estudante.',
    statement:
      'Implemente a função `classificarNota(nota)` que retorna `"Aprovado"` se `nota >= 7`, `"Recuperação"` se `nota >= 5` (e menor que 7) e `"Reprovado"` se `nota < 5`.',
    functionName: 'classificarNota',
    starterCode: `function classificarNota(nota) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Teste primeiro `nota >= 7`, depois `nota >= 5`, e por fim retorne `"Reprovado"`.',
    testCases: [
      { label: 'Nota de aprovação', args: [7], expected: 'Aprovado' },
      { label: 'Nota de recuperação', args: [5.5], expected: 'Recuperação' },
      { label: 'Nota baixa', args: [4], expected: 'Reprovado' },
    ],
  },
  {
    slug: 'somar-pares',
    number: 7,
    title: 'Soma dos Números Pares',
    difficulty: 'Intermediário',
    topic: 'Filtro e Acumulação',
    summary: 'Some apenas os números pares de um array.',
    statement:
      'Implemente a função `somarPares(numeros)` que percorre um array de números e retorna a soma apenas dos valores pares. Se não houver pares ou o array estiver vazio, retorne `0`.',
    functionName: 'somarPares',
    starterCode: `function somarPares(numeros) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Acumule em uma variável `soma` iniciada em `0` apenas quando `n % 2 === 0`.',
    testCases: [
      { label: 'Mistura de pares e ímpares', args: [[1, 2, 3, 4, 5, 6]], expected: 12 },
      { label: 'Apenas ímpares', args: [[1, 3, 5]], expected: 0 },
      { label: 'Array vazio', args: [[]], expected: 0 },
    ],
  },
  {
    slug: 'palindromo',
    number: 8,
    title: 'Detector de Palíndromo',
    difficulty: 'Intermediário',
    topic: 'Manipulação de Strings',
    summary: 'Verifique se uma palavra se lê igual de trás para frente.',
    statement:
      'Implemente a função `ehPalindromo(palavra)` que retorna `true` se `palavra` for um palíndromo (ignorando letras maiúsculas e espaços nas extremidades) e `false` caso contrário.',
    functionName: 'ehPalindromo',
    starterCode: `function ehPalindromo(palavra) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Normalize com `.trim().toLowerCase()` e compare a string com ela invertida (`split("").reverse().join("")`).',
    testCases: [
      { label: 'Palíndromo clássico', args: ['arara'], expected: true },
      { label: 'Com letras maiúsculas e espaços', args: ['  Ana  '], expected: true },
      { label: 'Não é palíndromo', args: ['codigo'], expected: false },
    ],
  },
  {
    slug: 'remover-duplicados',
    number: 9,
    title: 'Remover Valores Duplicados',
    difficulty: 'Intermediário',
    topic: 'Arrays e Inclusão',
    summary: 'Retorne um novo array mantendo apenas a primeira ocorrência de cada item.',
    statement:
      'Implemente a função `removerDuplicados(itens)` que recebe um array e retorna um novo array sem elementos repetidos, preservando a ordem original.',
    functionName: 'removerDuplicados',
    starterCode: `function removerDuplicados(itens) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Crie um array resultado vazio e só adicione um item com `.push(item)` se ele ainda não estiver lá (`.includes(item)`).',
    testCases: [
      { label: 'Lista com repetições', args: [[1, 2, 2, 3, 1, 4]], expected: [1, 2, 3, 4] },
      { label: 'Strings repetidas', args: [['a', 'b', 'a']], expected: ['a', 'b'] },
      { label: 'Array vazio', args: [[]], expected: [] },
    ],
  },
  {
    slug: 'inverter-array',
    number: 10,
    title: 'Inverter Lista Sem Mutar',
    difficulty: 'Intermediário',
    topic: 'Índices e Cópia Segura',
    summary: 'Monte um novo array com os elementos na ordem inversa.',
    statement:
      'Implemente a função `inverterArray(itens)` que retorna um novo array com os elementos de `itens` na ordem inversa, sem alterar o array original.',
    functionName: 'inverterArray',
    starterCode: `function inverterArray(itens) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Percorra de `itens.length - 1` até `0` e vá colocando cada elemento em um novo array.',
    testCases: [
      { label: 'Lista de números', args: [[1, 2, 3, 4]], expected: [4, 3, 2, 1] },
      { label: 'Lista de palavras', args: [['inicio', 'meio', 'fim']], expected: ['fim', 'meio', 'inicio'] },
      { label: 'Array vazio', args: [[]], expected: [] },
    ],
  },
  {
    slug: 'total-concluidos',
    number: 11,
    title: 'Somar XP de Aulas Concluídas',
    difficulty: 'Intermediário',
    topic: 'Arrays de Objetos',
    summary: 'Filtre objetos por propriedade booleana e some um campo numérico.',
    statement:
      'Implemente a função `somarXpConcluido(aulas)` que recebe um array de objetos no formato `{ titulo, xp, concluida }` e retorna a soma de `xp` apenas das aulas com `concluida === true`.',
    functionName: 'somarXpConcluido',
    starterCode: `function somarXpConcluido(aulas) {
  // Escreva sua lógica aqui
}
`,
    hint: 'A cada item do array, verifique `if (aula.concluida)` antes de somar `aula.xp`.',
    testCases: [
      {
        label: 'Aulas mistas',
        args: [
          [
            { titulo: 'Variáveis', xp: 50, concluida: true },
            { titulo: 'Loops', xp: 80, concluida: false },
            { titulo: 'Funções', xp: 70, concluida: true },
          ],
        ],
        expected: 120,
      },
      {
        label: 'Nenhuma concluída',
        args: [[{ titulo: 'Lógica', xp: 40, concluida: false }]],
        expected: 0,
      },
      { label: 'Lista vazia', args: [[]], expected: 0 },
    ],
  },
  {
    slug: 'contar-palavras',
    number: 12,
    title: 'Contador de Palavras',
    difficulty: 'Intermediário',
    topic: 'Strings e Limpeza de Entrada',
    summary: 'Conte quantas palavras existem em uma frase ignorando espaços sobrando.',
    statement:
      'Implemente a função `contarPalavras(frase)` que retorna o número de palavras em `frase`, ignorando espaços extras no início, no fim ou entre palavras. Se `frase` estiver vazia ou só com espaços, retorne `0`.',
    functionName: 'contarPalavras',
    starterCode: `function contarPalavras(frase) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Use `.trim()` primeiro; se ficar vazio (`""`), retorne `0`. Caso contrário, separe por um ou mais espaços com `.split(/\\s+/)`.',
    testCases: [
      { label: 'Frase normal', args: ['Aprender logica no terminal'], expected: 4 },
      { label: 'Espaços extras nas pontas e no meio', args: ['  ola   mundo   js  '], expected: 3 },
      { label: 'Apenas espaços', args: ['    '], expected: 0 },
    ],
  },
]

export function getChallengeBySlug(slug: string): JsChallenge | undefined {
  return JS_CHALLENGES.find((challenge) => challenge.slug === slug)
}