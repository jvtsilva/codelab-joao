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
    ],
  },
  {
    slug: 'somar-pares',
    number: 4,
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
    number: 5,
    title: 'Detector de Palíndromo',
    difficulty: 'Intermediário',
    topic: 'Manipulação de Strings',
    summary: 'Verifique se uma palavra ou frase se lê igual de trás para frente.',
    statement:
      'Implemente a função `ehPalindromo(palavra)` que retorna `true` se `palavra` for um palíndromo (ignorando letras maiúsculas e espaços nas extremidades) e `false` caso contrário.',
    functionName: 'ehPalindromo',
    starterCode: `function ehPalindromo(palavra) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Normalize com `.trim().toLowerCase()` e compare a string com ela invertida.',
    testCases: [
      { label: 'Palíndromo clássico', args: ['arara'], expected: true },
      { label: 'Com letras maiúsculas', args: ['Ana'], expected: true },
      { label: 'Não é palíndromo', args: ['codigo'], expected: false },
    ],
  },
]

export function getChallengeBySlug(slug: string): JsChallenge | undefined {
  return JS_CHALLENGES.find((challenge) => challenge.slug === slug)
}