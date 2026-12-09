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

const MODULO_UNICO = 'Módulo 01 · Fundamentos da Lógica de Programação'

export const LESSONS: Lesson[] = [
  {
    id: 'aula-01-o-que-e-algoritmo',
    slug: 'o-que-e-algoritmo',
    module: MODULO_UNICO,
    title: 'Aula 01 — O Que É um Algoritmo?',
    summary:
      'Entenda o que significa pensar de forma algorítmica, por que a ordem e a clareza importam e como o computador executa instruções.',
    duration: '18 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Um algoritmo é uma sequência finita, clara e ordenada de passos para resolver um problema ou concluir uma tarefa. Quando você segue uma receita de café, monta um móvel pelo manual ou calcula quanto tempo falta para terminar uma corrida de 5 km, você está seguindo um algoritmo.',
      },
      {
        heading: '2. Por Que o Computador Precisa de Instruções Exatas?',
        body: 'Seres humanos preenchem lacunas pelo contexto. Se alguém disser "faça um café", você sabe que precisa esquentar a água e colocar o pó no filtro. O computador não tem bom senso nem intuição: ele executa literalmente o que foi escrito, na ordem exata de cima para baixo. Todo bom algoritmo tem início, meio, fim e nenhuma instrução vaga.',
      },
      {
        heading: '3. Exemplo Comentado no Terminal',
        body: 'Crie um arquivo chamado `aula-01.js` e execute `node aula-01.js` no terminal. Observe como cada linha roda exatamente na sequência em que foi escrita.',
        code: `// Arquivo: aula-01.js
// Execute no terminal com: node aula-01.js

// Cada console.log() representa um passo executado em ordem:
console.log("1. Abrir o editor de codigo")
console.log("2. Escrever as instrucoes na ordem certa")
console.log("3. Salvar o arquivo aula-01.js")
console.log("4. Rodar no terminal com Node.js")

// Saida esperada no terminal:
// 1. Abrir o editor de codigo
// 2. Escrever as instrucoes na ordem certa
// 3. Salvar o arquivo aula-01.js
// 4. Rodar no terminal com Node.js`,
      },
      {
        heading: '4. Teste de Mesa (O Que Acontece Linha por Linha)',
        body: 'Ao rodar `node aula-01.js`, o Node lê a linha 4 e imprime o texto 1. Só depois de terminar a linha 4 ele passa para a linha 5, depois linha 6 e linha 7. Nenhuma linha pula a frente da outra sozinha.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Inverter a ordem lógica dos passos (por exemplo, tentar mostrar um resultado antes de calcular) ou esquecer as aspas ao redor de textos no `console.log(...)`, fazendo o JavaScript achar que aquela palavra é um comando.',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'No arquivo `aula-01.js`, escreva um algoritmo de 4 passos mostrando a rotina para preparar uma bebida ou sair para treinar, usando um `console.log(...)` para cada passo, e rode no terminal.',
      },
    ],
  },
  {
    id: 'aula-02-pseudocodigo',
    slug: 'pseudocodigo',
    module: MODULO_UNICO,
    title: 'Aula 02 — Pseudocódigo: Planejando Antes de Codar',
    summary:
      'Aprenda a rascunhar a solução em português estruturado antes de escrever código real para evitar travar na sintaxe.',
    duration: '20 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Antes de construir uma casa, o engenheiro faz uma planta baixa. Antes de escrever código, o programador rascunha o **pseudocódigo**: uma descrição estruturada da lógica em português simples, focada apenas em resolver o problema sem brigar com símbolos da linguagem.',
      },
      {
        heading: '2. Como Escrever um Bom Pseudocódigo',
        body: 'Um pseudocódigo claro organiza o pensamento em três blocos: **Entradas** (o que eu preciso saber?), **Processamento** (que conta ou regra eu aplico?) e **Saída** (o que eu mostro no final?). Não existe uma única sintaxe oficial — o importante é qualquer pessoa ler e entender o fluxo.',
      },
      {
        heading: '3. Do Pseudocódigo Para o JavaScript',
        body: 'Veja como o planejamento em comentário vira código real em `aula-02.js`. Rode `node aula-02.js` no terminal.',
        code: `// Arquivo: aula-02.js
// Execute no terminal com: node aula-02.js

// === PSEUDOCODIGO ===
// ENTRADAS:
//   distanciaKm = 5
//   tempoMinutos = 25
// PROCESSAMENTO:
//   ritmoMedio = tempoMinutos / distanciaKm
// SAIDA:
//   Mostrar o ritmo medio em minutos por km

// === CODIGO EM JAVASCRIPT ===
const distanciaKm = 5
const tempoMinutos = 25
const ritmoMedio = tempoMinutos / distanciaKm

console.log("Ritmo medio (min/km):", ritmoMedio)

// Saida esperada no terminal:
// Ritmo medio (min/km): 5`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Primeiro guardamos `5` em `distanciaKm` e `25` em `tempoMinutos`. Na linha seguinte, `25 / 5` é calculado e o resultado `5` vai para `ritmoMedio`. Por fim, `console.log` exibe `Ritmo medio (min/km): 5`.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Pular direto para o teclado sem entender o problema. Quando você escreve 3 ou 4 linhas de pseudocódigo antes, percebe na hora se está faltando algum dado para fazer a conta.',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'Escreva o pseudocódigo em comentários para calcular quanto custa dividir uma conta de restaurante entre 4 pessoas (incluindo 10% de taxa de serviço) e depois escreva o código JavaScript abaixo dele.',
      },
    ],
  },
  {
    id: 'aula-03-variaveis-e-tipos-de-dados',
    slug: 'variaveis-e-tipos-de-dados',
    module: MODULO_UNICO,
    title: 'Aula 03 — Variáveis e Tipos de Dados',
    summary:
      'Entenda como armazenar informações na memória com nomes claros (const e let) e conheça os tipos fundamentais: texto, número e booleano.',
    duration: '22 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Imagine caixas organizadoras com etiquetas escritas por fora: uma caixa diz `"nome"`, outra diz `"idade"` e outra diz `"ativo"`. Na programação, **variável** é exatamente isso: um espaço na memória com um nome para guardar um dado e reutilizá-lo depois.',
      },
      {
        heading: '2. const vs. let e os Tipos Básicos',
        body: 'Em JavaScript moderno, usamos `const` para valores que **não serão substituídos** e `let` para valores que **mudam ao longo do programa**. Já os 3 tipos de dados essenciais são:\n• **String (texto):** sempre entre aspas (`"Joao"`, `"Sao Paulo"`).\n• **Number (número):** inteiros ou decimais com ponto (`10`, `7.5`).\n• **Boolean (lógico):** apenas `true` (verdadeiro) ou `false` (falso).',
      },
      {
        heading: '3. Exemplo Comentado no Terminal',
        body: 'Rode `node aula-03.js` e observe como cada tipo de dado se comporta e como uma variável `let` pode ser atualizada.',
        code: `// Arquivo: aula-03.js
// Execute no terminal com: node aula-03.js

const curso = "Codelab Joao"   // string (texto)
const totalAulas = 9           // number (numero inteiro)
const notaMinima = 7.5         // number (numero decimal)
let aulasConcluidas = 2        // let porque vai mudar
let moduloFinalizado = false   // boolean (true ou false)

// Atualizando o valor de uma variavel let:
aulasConcluidas = 3

console.log("Curso:", curso)
console.log("Progresso:", aulasConcluidas, "de", totalAulas)
console.log("Nota minima:", notaMinima)
console.log("Finalizado?", moduloFinalizado)

// Saida esperada no terminal:
// Curso: Codelab Joao
// Progresso: 3 de 9
// Nota minima: 7.5
// Finalizado? false`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Na linha `let aulasConcluidas = 2`, a caixa começa com `2`. Quando o programa chega em `aulasConcluidas = 3`, o valor antigo `2` é descartado e substituído por `3`. O `console.log` lê sempre o valor mais recente.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Tentar reatribuir uma variável criada com `const` (gera `TypeError: Assignment to constant variable`) ou escrever `true` e `false` entre aspas (`"false"`), o que transforma o booleano em um simples texto.',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'Crie variáveis para representar o perfil de um usuário (`nome`, `idade`, `alturaEmMetros` e `estaLogado`). Depois atualize `estaLogado` de `false` para `true` e exiba tudo no terminal.',
      },
    ],
  },
  {
    id: 'aula-04-entrada-e-saida-de-dados',
    slug: 'entrada-e-saida-de-dados',
    module: MODULO_UNICO,
    title: 'Aula 04 — Entrada e Saída de Dados',
    summary:
      'Veja como um programa recebe informações de fora, converte textos em números quando necessário e exibe respostas claras.',
    duration: '20 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Um caixa eletrônico sem teclado nem tela não serve para nada. A **entrada de dados** é como o programa recebe informações externas (teclado, terminal, formulário) e a **saída de dados** é como ele devolve a resposta.',
      },
      {
        heading: '2. Como Receber Dados no Terminal Com Node.js',
        body: 'No terminal, `console.log(...)` faz a saída. Para passar valores direto pelo comando do terminal, usamos `process.argv[2]`, `process.argv[3]`, e assim por diante. Todo dado que vem do terminal chega inicialmente como **texto (string)** — se for número para fazer conta, convertemos com `Number(...)`.',
      },
      {
        heading: '3. Exemplo Comentado no Terminal',
        body: 'Salve como `aula-04.js` e execute passando seu nome e sua idade: `node aula-04.js Joao 25`.',
        code: `// Arquivo: aula-04.js
// Execute no terminal com: node aula-04.js Joao 25

// Entrada de dados via argumentos do terminal (com valor padrao caso nao informe):
const nome = process.argv[2] || "Visitante"
const idadeTexto = process.argv[3] || "20"

// Convertendo a entrada de texto para numero:
const idade = Number(idadeTexto)
const idadeAnoQueVem = idade + 1

// Saida formatada usando template string (crase):
console.log(\`Ola, \${nome}! Hoje voce tem \${idade} anos.\`)
console.log(\`No proximo ano voce tera \${idadeAnoQueVem} anos.\`)

// Saida esperada ao rodar: node aula-04.js Joao 25
// Ola, Joao! Hoje voce tem 25 anos.
// No proximo ano voce tera 26 anos.`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Quando você digita `node aula-04.js Joao 25`, o Node coloca `"Joao"` em `process.argv[2]` e `"25"` (texto) em `process.argv[3]`. A função `Number("25")` transforma em `25` numérico, permitindo somar `25 + 1 = 26`.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Esquecer de converter a entrada numérica com `Number(...)`. Sem essa conversão, `"25" + 1` vira `"251"` em vez de `26`, porque o JavaScript entende que você quer juntar dois textos.',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'Crie um script que receba o preço de um produto e a quantidade comprada pelo terminal (`node aula-04.js 15 3`), converta ambos com `Number(...)` e imprima o valor total da compra.',
      },
    ],
  },
  {
    id: 'aula-05-operadores-aritmeticos',
    slug: 'operadores-aritmeticos',
    module: MODULO_UNICO,
    title: 'Aula 05 — Operadores Aritméticos (+, -, *, /, %)',
    summary:
      'Domine as operações matemáticas no código, entenda o resto da divisão (%) e evite armadilhas entre soma e texto.',
    duration: '20 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Calculadoras de desconto, divisão de parcelas, média de notas e controle de estoque usam operações matemáticas básicas. Na programação, usamos símbolos específicos para cada conta.',
      },
      {
        heading: '2. Os 5 Operadores Aritméticos Essenciais',
        body: '• `+` **Soma** (`10 + 5` → `15`)\n• `-` **Subtração** (`10 - 5` → `5`)\n• `*` **Multiplicação** (`10 * 5` → `50`)\n• `/` **Divisão** (`10 / 4` → `2.5`)\n• `%` **Módulo / Resto da divisão** (`10 % 3` → `1`, pois `10` dividido por `3` dá `3` e sobra `1`). O `%` é muito usado para descobrir se um número é par (`numero % 2 === 0`).',
      },
      {
        heading: '3. Exemplo Comentado no Terminal',
        body: 'Rode `node aula-05.js` e veja cada operador funcionando na prática.',
        code: `// Arquivo: aula-05.js
// Execute no terminal com: node aula-05.js

const valorCompra = 120
const desconto = 15
const parcelas = 3

const valorComDesconto = valorCompra - desconto
const valorParcela = valorComDesconto / parcelas
const restoCentavos = 10 % 3

console.log("Valor com desconto:", valorComDesconto)
console.log("3 parcelas de:", valorParcela)
console.log("Resto de 10 / 3:", restoCentavos)

// Dica pratica: numero par tem resto 0 na divisao por 2
const numero = 14
console.log("Resto de 14 por 2:", numero % 2)

// Saida esperada no terminal:
// Valor com desconto: 105
// 3 parcelas de: 35
// Resto de 10 / 3: 1
// Resto de 14 por 2: 0`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Primeiro `120 - 15` resulta em `105`. Em seguida, `105 / 3` resulta em `35`. Já `14 % 2` divide `14` por `2` (dá `7` exato) e retorna o resto `0`.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Confundir `/` (quociente da divisão) com `%` (apenas o que sobra da divisão), ou usar `x` em vez de `*` para multiplicar.',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'Dado um total de `135` minutos de treino na semana, calcule quantas horas inteiras (`Math.floor(135 / 60)`) e quantos minutos restantes (`135 % 60`) isso representa.',
      },
    ],
  },
  {
    id: 'aula-06-operadores-relacionais',
    slug: 'operadores-relacionais',
    module: MODULO_UNICO,
    title: 'Aula 06 — Operadores Relacionais (Comparações)',
    summary:
      'Aprenda a comparar valores com >, <, >=, <=, === e !== e entenda por que toda comparação resulta em true ou false.',
    duration: '20 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Toda regra do dia a dia envolve comparar duas coisas: "minha nota foi maior ou igual a 7?", "o saldo é suficiente para pagar a conta?", "a senha digitada é igual à senha cadastrada?".',
      },
      {
        heading: '2. Os 6 Operadores Relacionais',
        body: 'Toda comparação devolve sempre um **booleano** (`true` ou `false`):\n• `>` maior que\n• `<` menor que\n• `>=` maior ou igual a\n• `<=` menor ou igual a\n• `===` igual a (compara valor e tipo)\n• `!==` diferente de (compara valor e tipo)',
      },
      {
        heading: '3. Exemplo Comentado no Terminal',
        body: 'Rode `node aula-06.js` e observe o resultado booleano de cada comparação.',
        code: `// Arquivo: aula-06.js
// Execute no terminal com: node aula-06.js

const saldo = 150
const precoTenis = 150
const metaKm = 10
const kmCorridos = 7.5

console.log("Saldo paga o tenis? (>=):", saldo >= precoTenis)
console.log("Saldo sobra dinheiro? (>):", saldo > precoTenis)
console.log("Bateu a meta de km? (>=):", kmCorridos >= metaKm)
console.log("Km diferente de zero? (!==):", kmCorridos !== 0)
console.log("Comparacao estrita (===):", 10 === "10")

// Saida esperada no terminal:
// Saldo paga o tenis? (>=): true
// Saldo sobra dinheiro? (>): false
// Bateu a meta de km? (>=): false
// Km diferente de zero? (!==): true
// Comparacao estrita (===): false`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Como `saldo` é `150` e `precoTenis` é `150`, `150 >= 150` é `true` (pois inclui igualdade), mas `150 > 150` é `false` (pois não é estritamente maior). Já `10 === "10"` dá `false` porque número não é igual a texto.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Usar apenas um sinal de igual (`=`) achando que está comparando. Um `=` guarda valor na variável; para comparar igualdade, use sempre três iguais (`===`).',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'Crie variáveis `temperaturaAtual = 31` e `limiteAlerta = 30`. Imprima comparações testando se está acima do limite (`>`), dentro do limite (`<=`) e igual ao limite (`===`).',
      },
    ],
  },
  {
    id: 'aula-07-operadores-logicos',
    slug: 'operadores-logicos',
    module: MODULO_UNICO,
    title: 'Aula 07 — Operadores Lógicos (&&, || e !)',
    summary:
      'Combine duas ou mais condições usando E (&&), OU (||) e NÃO (!) para modelar regras reais.',
    duration: '22 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Na vida real, raramente uma decisão depende de uma única condição. Para embarcar em um voo, você precisa ter passagem **E** documento. Para descansar, basta ser sábado **OU** domingo. Operadores lógicos conectam essas condições.',
      },
      {
        heading: '2. Tabela Rápida de &&, || e !',
        body: '• `&&` **(E / AND):** só retorna `true` se **todas** as condições forem `true`. Se uma falhar, tudo dá `false`.\n• `||` **(OU / OR):** retorna `true` se **pelo menos uma** condição for `true`.\n• `!` **(NÃO / NOT):** inverte o resultado (`!true` vira `false`, `!false` vira `true`).',
      },
      {
        heading: '3. Exemplo Comentado no Terminal',
        body: 'Rode `node aula-07.js` e veja cada operador lógico combinando condições.',
        code: `// Arquivo: aula-07.js
// Execute no terminal com: node aula-07.js

const temPassagem = true
const temDocumento = false
console.log("Pode embarcar (&&):", temPassagem && temDocumento)

const pagamentoPix = false
const pagamentoCartao = true
console.log("Pagamento aprovado (||):", pagamentoPix || pagamentoCartao)

const contaBloqueada = false
console.log("Acesso liberado (!):", !contaBloqueada)

// Combinando relacional + logico:
const idade = 22
const temCnh = true
const podeDirigir = idade >= 18 && temCnh
console.log("Pode dirigir:", podeDirigir)

// Saida esperada no terminal:
// Pode embarcar (&&): false
// Pagamento aprovado (||): true
// Acesso liberado (!): true
// Pode dirigir: true`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Em `temPassagem && temDocumento`, temos `true && false`. Como o `&&` exige que ambos sejam verdadeiros, o resultado final é `false`. Já em `pagamentoPix || pagamentoCartao` (`false || true`), basta um `true` para resultar em `true`.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Escrever `idade >= 18 && <= 65` esquecendo de repetir a variável. Cada lado do `&&` ou `||` precisa ser uma comparação completa: `idade >= 18 && idade <= 65`.',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'Crie variáveis `nota = 8` e `frequencia = 70`. Escreva uma expressão com `&&` para testar se o aluno passou (`nota >= 7` e `frequencia >= 75`) e veja o resultado no terminal.',
      },
    ],
  },
  {
    id: 'aula-08-expressoes-e-ordem-de-execucao',
    slug: 'expressoes-e-ordem-de-execucao',
    module: MODULO_UNICO,
    title: 'Aula 08 — Expressões e Ordem de Execução (Precedência)',
    summary:
      'Entenda o que o computador calcula primeiro em expressões mistas e como usar parênteses para evitar bugs silenciosos.',
    duration: '24 min',
    sections: [
      {
        heading: '1. O Conceito na Vida Real',
        body: 'Na matemática da escola, `2 + 3 * 4` não dá `20`, e sim `14`, porque a multiplicação acontece antes da soma. Na programação, essa hierarquia se chama **precedência de operadores** e vale tanto para contas quanto para comparações lógicas.',
      },
      {
        heading: '2. A Ordem de Execução Passo a Passo',
        body: 'Quando uma expressão mistura vários operadores, o computador resolve nesta ordem:\n1. **Parênteses `(...)`** — sempre de dentro para fora.\n2. **Negação `!`**\n3. **Aritméticos** — primeiro `*`, `/` e `%`; depois `+` e `-`.\n4. **Relacionais** — `>`, `<`, `>=`, `<=`, `===`, `!==`.\n5. **Lógicos** — primeiro `&&`, por último `||`.',
      },
      {
        heading: '3. Exemplo Comentado no Terminal',
        body: 'Rode `node aula-08.js` e compare como os parênteses mudam o resultado final.',
        code: `// Arquivo: aula-08.js
// Execute no terminal com: node aula-08.js

// 1. Precedencia aritmetica:
const nota1 = 6
const nota2 = 8
const mediaErrada = nota1 + nota2 / 2       // Divide nota2 por 2 antes de somar!
const mediaCorreta = (nota1 + nota2) / 2    // Soma primeiro, depois divide

console.log("Media sem parenteses:", mediaErrada)
console.log("Media com parenteses:", mediaCorreta)

// 2. Precedencia logica (&& roda antes de ||):
const ehVip = true
const temCupom = false
const compraAcima200 = false

// Sem parenteses: ehVip || (temCupom && compraAcima200) -> true || false -> true
const ganhaFreteGratis = ehVip || (temCupom && compraAcima200)
console.log("Frete gratis:", ganhaFreteGratis)

// Saida esperada no terminal:
// Media sem parenteses: 10
// Media com parenteses: 7
// Frete gratis: true`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Em `nota1 + nota2 / 2`, o JavaScript faz `8 / 2 = 4` primeiro e depois `6 + 4 = 10` (média impossível para notas 6 e 8!). Com `(nota1 + nota2) / 2`, os parênteses forçam `6 + 8 = 14` antes da divisão `14 / 2 = 7`.',
      },
      {
        heading: '5. Erro Comum de Iniciante',
        body: 'Confiar na memória para precedência em expressões grandes. Mesmo quando você sabe a regra, colocar parênteses explícitos deixa o código mais legível para qualquer pessoa que for ler depois.',
      },
      {
        heading: '6. Desafio Prático da Aula',
        body: 'Calcule o preço final de um produto de `R$ 80` com `R$ 20` de desconto, multiplicado por `3` unidades, garantindo com parênteses que o desconto seja aplicado antes da multiplicação.',
      },
    ],
  },
  {
    id: 'aula-09-desafio-integrador-do-modulo',
    slug: 'desafio-integrador-do-modulo',
    module: MODULO_UNICO,
    title: 'Aula 09 — Fechamento: Integrando Toda a Base na Prática',
    summary:
      'Junte algoritmo, pseudocódigo, variáveis, entrada/saída e operadores em um analisador completo rodando no terminal.',
    duration: '25 min',
    sections: [
      {
        heading: '1. O Problema Real',
        body: 'Vamos juntar tudo o que você aprendeu neste módulo para construir um **Analisador de Aprovação e Bônus**: ele recebe o nome do aluno, duas notas e a quantidade de faltas, calcula a média com a precedência certa e verifica se o aluno foi aprovado e se ganhou bônus de assiduidade.',
      },
      {
        heading: '2. Planejamento em Pseudocódigo',
        body: 'Antes de olhar o código, veja o fluxo completo:\n• **Entradas:** `nome`, `nota1`, `nota2`, `faltas`.\n• **Processamento:** calcular `media = (nota1 + nota2) / 2`, checar `aprovado` (`media >= 7 && faltas <= 5`) e `ganhouBonus` (`aprovado && media >= 9 && faltas === 0`).\n• **Saída:** exibir o resumo completo no terminal.',
      },
      {
        heading: '3. Código Completo no Terminal',
        body: 'Salve como `aula-09.js` e execute `node aula-09.js Joao 9.5 9.0 0`.',
        code: `// Arquivo: aula-09.js
// Execute no terminal com: node aula-09.js Joao 9.5 9.0 0

// 1. Entradas (com valores padrao caso rode sem argumentos):
const nome = process.argv[2] || "Joao"
const nota1 = Number(process.argv[3] || 8)
const nota2 = Number(process.argv[4] || 7)
const faltas = Number(process.argv[5] || 2)

// 2. Processamento (aritmeticos + precedencia + relacionais + logicos):
const media = (nota1 + nota2) / 2
const notaSuficiente = media >= 7
const frequenciaSuficiente = faltas <= 5

const aprovado = notaSuficiente && frequenciaSuficiente
const ganhouBonus = aprovado && (media >= 9) && (faltas === 0)

// 3. Saida organizada:
console.log("=== BOLETIM DO ALUNO ===")
console.log("Aluno:", nome)
console.log("Media final:", media)
console.log("Faltas:", faltas)
console.log("Aprovado:", aprovado)
console.log("Bonus assiduidade:", ganhouBonus)

// Saida esperada ao rodar: node aula-09.js Joao 9.5 9.0 0
// === BOLETIM DO ALUNO ===
// Aluno: Joao
// Media final: 9.25
// Faltas: 0
// Aprovado: true
// Bonus assiduidade: true`,
      },
      {
        heading: '4. Teste de Mesa',
        body: 'Com `nota1 = 9.5`, `nota2 = 9.0` e `faltas = 0`: `(9.5 + 9.0) / 2` resulta em `9.25`. Como `9.25 >= 7` (`true`) e `0 <= 5` (`true`), `aprovado` vira `true`. Na linha do bônus, todas as 3 condições conectadas por `&&` são `true`, resultando em `true`.',
      },
      {
        heading: '5. O Que Você Dominou Aqui',
        body: 'Sem usar nem um único `if` complexo ou biblioteca externa, você já sabe estruturar um algoritmo, planejar em pseudocódigo, tipar dados, ler entradas do terminal, fazer cálculos seguros e escrever regras lógicas compostas.',
      },
      {
        heading: '6. Desafio Final do Módulo',
        body: 'Teste no terminal pelo menos 3 cenários diferentes (`node aula-09.js Ana 6 6.5 1`, `node aula-09.js Pedro 8 9 7` e o seu próprio nome) e confira se todas as regras respondem exatamente como esperado.',
      },
    ],
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug)
}
