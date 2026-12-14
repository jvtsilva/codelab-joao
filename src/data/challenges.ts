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
    topic: 'Operadores Aritméticos e Relacionais',
    summary: 'Identifique se um número inteiro é par ou ímpar usando resto da divisão.',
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
    slug: 'resto-da-divisao',
    number: 2,
    title: 'Dias Restantes Após Semanas',
    difficulty: 'Iniciante',
    topic: 'Operadores Aritméticos (%)',
    summary: 'Descubra quantos dias sobram ao agrupar dias em semanas de 7 dias.',
    statement:
      'Implemente a função `diasRestantes(totalDias)` que recebe um número inteiro de dias e retorna quantos dias sobram após formar semanas completas de 7 dias.',
    functionName: 'diasRestantes',
    starterCode: `function diasRestantes(totalDias) {
  // Escreva sua lógica aqui
}
`,
    hint: 'O resto da divisão de totalDias por 7 responde exatamente quantos dias sobram.',
    testCases: [
      { label: '23 dias (3 semanas + 2 dias)', args: [23], expected: 2 },
      { label: '14 dias exatos', args: [14], expected: 0 },
      { label: '5 dias', args: [5], expected: 5 },
    ],
  },
  {
    slug: 'dentro-da-faixa',
    number: 3,
    title: 'Número Dentro da Faixa',
    difficulty: 'Iniciante',
    topic: 'Operadores Relacionais e Lógicos',
    summary: 'Verifique se um número está entre um valor mínimo e um máximo (inclusive).',
    statement:
      'Implemente a função `dentroDaFaixa(valor, minimo, maximo)` que retorna `true` se `valor` for maior ou igual a `minimo` E menor ou igual a `maximo`, e `false` caso contrário.',
    functionName: 'dentroDaFaixa',
    starterCode: `function dentroDaFaixa(valor, minimo, maximo) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Combine duas comparações com `&&`: `valor >= minimo && valor <= maximo`.',
    testCases: [
      { label: 'Valor no meio da faixa', args: [15, 10, 20], expected: true },
      { label: 'Valor no limite mínimo', args: [10, 10, 20], expected: true },
      { label: 'Valor fora da faixa', args: [25, 10, 20], expected: false },
    ],
  },
  {
    slug: 'media-duas-notas',
    number: 4,
    title: 'Média de Duas Notas',
    difficulty: 'Iniciante',
    topic: 'Expressões e Precedência',
    summary: 'Calcule a média aritmética de duas notas respeitando a ordem de execução.',
    statement:
      'Implemente a função `mediaNotas(nota1, nota2)` que calcula e retorna a média aritmética simples entre `nota1` e `nota2`.',
    functionName: 'mediaNotas',
    starterCode: `function mediaNotas(nota1, nota2) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Use parênteses para somar antes de dividir por 2: `(nota1 + nota2) / 2`.',
    testCases: [
      { label: 'Notas 8 e 6', args: [8, 6], expected: 7 },
      { label: 'Notas decimais', args: [7.5, 8.5], expected: 8 },
      { label: 'Notas iguais', args: [9, 9], expected: 9 },
    ],
  },
  {
    slug: 'classificar-nota',
    number: 5,
    title: 'Classificador de Nota',
    difficulty: 'Iniciante',
    topic: 'Condicionais e Comparações',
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
    slug: 'pode-entrar-evento',
    number: 6,
    title: 'Regra de Entrada com Bônus',
    difficulty: 'Iniciante',
    topic: 'Operadores Lógicos (&& e ||)',
    summary: 'Combine idade, ingresso e convite VIP em uma expressão booleana.',
    statement:
      'Implemente a função `podeEntrar(idade, temIngresso, temConviteVip)` que retorna `true` se `idade >= 18` E (`temIngresso` OU `temConviteVip`). Caso contrário, retorna `false`.',
    functionName: 'podeEntrar',
    starterCode: `function podeEntrar(idade, temIngresso, temConviteVip) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Use parênteses no OU: `idade >= 18 && (temIngresso || temConviteVip)`.',
    testCases: [
      { label: 'Maior de idade com convite VIP', args: [20, false, true], expected: true },
      { label: 'Maior de idade sem ingresso e sem VIP', args: [22, false, false], expected: false },
      { label: 'Menor de idade mesmo com ingresso', args: [16, true, true], expected: false },
    ],
  },
  {
    slug: 'maior-numero',
    number: 7,
    title: 'Maior Número do Array',
    difficulty: 'Intermediário',
    topic: 'Arrays e Comparação',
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
    number: 8,
    title: 'Contador de Vogais',
    difficulty: 'Intermediário',
    topic: 'Strings e Repetição',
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
    number: 9,
    title: 'Média de Lista de Notas',
    difficulty: 'Intermediário',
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
    slug: 'somar-pares',
    number: 10,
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
    slug: 'buscar-valor-lista',
    number: 11,
    title: 'Buscar Valor em Lista',
    difficulty: 'Iniciante',
    topic: 'Percorrer e Buscar em Arrays',
    summary: 'Verifique se um elemento específico existe dentro de um array.',
    statement:
      'Implemente a função `contemValor(lista, alvo)` que percorre `lista` e retorna `true` se encontrar `alvo`, ou `false` caso contrário.',
    functionName: 'contemValor',
    starterCode: `function contemValor(lista, alvo) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Percorra com um `for` de `0` até `lista.length - 1` e retorne `true` assim que `lista[i] === alvo`.',
    testCases: [
      { label: 'Valor presente no meio', args: [[10, 25, 40], 25], expected: true },
      { label: 'Valor ausente', args: [[10, 25, 40], 99], expected: false },
      { label: 'Lista vazia', args: [[], 10], expected: false },
    ],
  },
  {
    slug: 'validar-senha-simples',
    number: 12,
    title: 'Validação de Tamanho Mínimo',
    difficulty: 'Iniciante',
    topic: 'Validação de Entrada e Condicionais',
    summary: 'Valide se um texto tem pelo menos o tamanho mínimo exigido.',
    statement:
      'Implemente a função `senhaValida(senha, tamanhoMinimo)` que retorna `true` se `senha` for uma string com comprimento maior ou igual a `tamanhoMinimo`, e `false` caso contrário.',
    functionName: 'senhaValida',
    starterCode: `function senhaValida(senha, tamanhoMinimo) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Verifique `typeof senha === "string" && senha.length >= tamanhoMinimo`.',
    testCases: [
      { label: 'Senha dentro do tamanho mínimo', args: ['codelab123', 6], expected: true },
      { label: 'Senha curta demais', args: ['abc', 6], expected: false },
      { label: 'Senha no limite exato', args: ['1234', 4], expected: true },
    ],
  },
  {
    slug: 'soma-diagonal-matriz',
    number: 13,
    title: 'Soma da Diagonal Principal',
    difficulty: 'Intermediário',
    topic: 'Matrizes e Índices',
    summary: 'Some os elementos da diagonal principal de uma matriz quadrada.',
    statement:
      'Implemente a função `somaDiagonal(matriz)` que recebe uma matriz quadrada de números (`n x n`) e retorna a soma dos elementos onde linha e coluna têm o mesmo índice (`matriz[i][i]`).',
    functionName: 'somaDiagonal',
    starterCode: `function somaDiagonal(matriz) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Em uma matriz `n x n`, a diagonal principal é formada por `matriz[0][0]`, `matriz[1][1]`, e assim por diante.',
    testCases: [
      {
        label: 'Matriz 2x2',
        args: [
          [
            [2, 5],
            [7, 3],
          ],
        ],
        expected: 5,
      },
      {
        label: 'Matriz 3x3',
        args: [
          [
            [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9],
          ],
        ],
        expected: 15,
      },
      { label: 'Matriz vazia', args: [[]], expected: 0 },
    ],
  },
  {
    slug: 'ordenar-crescente',
    number: 14,
    title: 'Ordenar Números em Ordem Crescente',
    difficulty: 'Intermediário',
    topic: 'Ordenação Básica de Vetores',
    summary: 'Retorne uma nova lista com os números ordenados do menor para o maior.',
    statement:
      'Implemente a função `ordenarCrescente(numeros)` que recebe um array de números e retorna um novo array ordenado em ordem crescente sem alterar o array original.',
    functionName: 'ordenarCrescente',
    starterCode: `function ordenarCrescente(numeros) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Copie o array primeiro (`[...numeros]`) antes de ordenar para não mutar a entrada original.',
    testCases: [
      { label: 'Números fora de ordem', args: [[40, 10, 30, 20]], expected: [10, 20, 30, 40] },
      { label: 'Inclui negativos e zero', args: [[5, -2, 0, 3]], expected: [-2, 0, 3, 5] },
      { label: 'Array vazio', args: [[]], expected: [] },
    ],
  },
  {
    slug: 'calcular-preco-com-desconto',
    number: 15,
    title: 'Preço Final com Desconto',
    difficulty: 'Intermediário',
    topic: 'Funções, Parâmetros e Retorno',
    summary: 'Calcule o valor final aplicando um percentual de desconto com validação.',
    statement:
      'Implemente a função `precoComDesconto(preco, percentual)` que calcula o preço final após aplicar `percentual` (ex.: `20` significa `20%`). Se `preco <= 0` ou `percentual < 0` ou `percentual > 100`, retorne `0`.',
    functionName: 'precoComDesconto',
    starterCode: `function precoComDesconto(preco, percentual) {
  // Escreva sua lógica aqui
}
`,
    hint: 'Valide os limites primeiro e depois calcule `preco * (1 - percentual / 100)`.',
    testCases: [
      { label: '20% de desconto em 100', args: [100, 20], expected: 80 },
      { label: '0% de desconto', args: [50, 0], expected: 50 },
      { label: 'Percentual inválido', args: [100, 150], expected: 0 },
    ],
  },
]

export function getChallengeBySlug(slug: string): JsChallenge | undefined {
  return JS_CHALLENGES.find((challenge) => challenge.slug === slug)
}
