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
  // ==========================================
  // MÓDULO 01 · BASE: PROGRAMAÇÃO, LÓGICA E JS (Aulas 01–04)
  // ==========================================
  {
    id: 'aula-01-o-que-e-programacao',
    slug: 'o-que-e-programacao',
    module: 'Módulo 01 · Base: Programação, Lógica e JS',
    title: 'Aula 01 — O Que É Programação de Verdade?',
    summary:
      'Entenda o que significa programar, por que o computador não adivinha intenções e como transformar uma ideia em passos claros.',
    duration: '15 min',
    sections: [
      {
        heading: '1. Programar É Escrever Passos Claros',
        body: 'Programar não é decorar comandos difíceis: é explicar um passo a passo tão claro que o computador consiga executar sem precisar adivinhar o que você quis dizer.',
      },
      {
        heading: '2. O Computador Segue Ordens ao Pé da Letra',
        body: 'Na conversa entre pessoas, muita coisa fica implícita. O computador não tem contexto: ele executa exatamente o que foi escrito, na ordem em que aparece.',
      },
      {
        heading: '3. Código e Resultado Esperado no Terminal',
        body: 'Salve como `aula-01.js` e rode `node aula-01.js` no terminal. Cada `console.log(...)` imprime uma linha na ordem.',
        code: `// Arquivo: aula-01.js
// Execute no terminal com: node aula-01.js

console.log("Passo 1: preparar o ambiente")
console.log("Passo 2: ler as instrucoes com calma")
console.log("Passo 3: ver o resultado na tela")

// Resultado esperado no terminal:
// Passo 1: preparar o ambiente
// Passo 2: ler as instrucoes com calma
// Passo 3: ver o resultado na tela`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Adicione mais uma linha com `console.log(...)` escrevendo o que você quer construir no futuro e rode `node aula-01.js` de novo. Dica: mantenha o texto entre aspas.',
      },
    ],
  },
  {
    id: 'aula-02-como-funciona-a-logica',
    slug: 'como-funciona-a-logica',
    module: 'Módulo 01 · Base: Programação, Lógica e JS',
    title: 'Aula 02 — Como Funciona a Lógica de Programação',
    summary:
      'Veja o ciclo de entrada, processamento e saída, como a ordem das linhas muda o resultado e como decisões funcionam.',
    duration: '18 min',
    sections: [
      {
        heading: '1. Entrada, Processamento e Saída',
        body: 'Quase toda lógica segue esse ciclo: você recebe um valor de entrada, aplica uma regra de processamento em cima dele e mostra uma saída.',
      },
      {
        heading: '2. A Ordem das Linhas Importa',
        body: 'O JavaScript lê o arquivo de cima para baixo. Se você tentar exibir um resultado antes de calcular o valor, a lógica falha.',
      },
      {
        heading: '3. Lógica na Prática no Terminal',
        body: 'Veja como um valor entra, é multiplicado e depois aparece no terminal junto com uma decisão simples.',
        code: `// Arquivo: aula-02.js
// Execute no terminal com: node aula-02.js

const valorInicial = 10
const resultado = valorInicial * 2
console.log("Saida:", resultado)

const metaBatida = true
if (metaBatida) {
  console.log("Meta concluida hoje!")
} else {
  console.log("Ainda falta concluir a meta.")
}

// Resultado esperado no terminal:
// Saida: 20
// Meta concluida hoje!`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Troque `metaBatida` para `false`, salve o arquivo e rode `node aula-02.js` para ver o `else` funcionar.',
      },
    ],
  },
  {
    id: 'aula-03-o-que-e-javascript-e-como-roda',
    slug: 'o-que-e-javascript-e-como-roda',
    module: 'Módulo 01 · Base: Programação, Lógica e JS',
    title: 'Aula 03 — O Que É JavaScript e Como Ele Roda no Terminal',
    summary:
      'Descubra o que é o JavaScript, por que ele é tão usado e como executar scripts com Node.js direto no terminal.',
    duration: '18 min',
    sections: [
      {
        heading: '1. O Que É o JavaScript?',
        body: 'JavaScript é uma linguagem de programação usada para criar lógica em sites, sistemas web, APIs e scripts no terminal. É uma ótima porta de entrada porque dá retorno rápido e serve para projetos grandes.',
      },
      {
        heading: '2. Como Rodar Com Node.js no Terminal',
        body: 'Com o Node.js instalado, você executa arquivos `.js` direto no terminal do seu computador, sem precisar abrir página web para testar sua lógica.',
      },
      {
        heading: '3. Exemplo no Terminal',
        body: 'Rode `node aula-03.js` e veja como variáveis entram dentro de frases usando crase e `${...}`.',
        code: `// Arquivo: aula-03.js
// Execute no terminal com: node aula-03.js

const linguagem = "JavaScript"
const ano = 2026

console.log(\`Aprendendo \${linguagem} no terminal em \${ano}.\`)

// Resultado esperado no terminal:
// Aprendendo JavaScript no terminal em 2026.`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Crie `const nome = "Seu Nome"` e exiba `"Ola, Seu Nome! Rodando JS no terminal."`. Dica: use crase (`) ao redor do texto.',
      },
    ],
  },
  {
    id: 'aula-04-contas-e-ordem-no-terminal',
    slug: 'contas-e-ordem-no-terminal',
    module: 'Módulo 01 · Base: Programação, Lógica e JS',
    title: 'Aula 04 — Fazendo Contas e Entendendo Prioridades',
    summary:
      'Veja como o JavaScript calcula números no terminal, a diferença entre texto e número e o uso de parênteses.',
    duration: '18 min',
    sections: [
      {
        heading: '1. Número Sem Aspas vs. Texto Com Aspas',
        body: 'Sem aspas, `2 + 3` calcula e retorna `5`. Com aspas em `"2 + 3"`, vira texto e não faz conta.',
      },
      {
        heading: '2. Prioridade das Contas e Parênteses',
        body: 'Multiplicação (`*`) e divisão (`/`) vêm antes de soma (`+`) e subtração (`-`). Use parênteses `(...)` para deixar claro o que deve ser calculado primeiro.',
      },
      {
        heading: '3. Contas e Tipos no Terminal',
        body: 'Repare também na diferença entre somar números e colar texto com `"5" + 3`.',
        code: `// Arquivo: aula-04.js
// Execute no terminal com: node aula-04.js

console.log("Soma real:", 2 + 3)
console.log("Texto literal:", "2 + 3")
console.log("Sem parenteses:", 10 + 5 * 2)
console.log("Com parenteses:", (10 + 5) * 2)
console.log("Colou texto:", "5" + 3)
console.log("Somou de verdade:", Number("5") + 3)

// Resultado esperado no terminal:
// Soma real: 5
// Texto literal: 2 + 3
// Sem parenteses: 20
// Com parenteses: 30
// Colou texto: 53
// Somou de verdade: 8`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Calcule quantos minutos existem em `4` horas no terminal e imprima o resultado. Dica: `4 * 60`.',
      },
    ],
  },

  // ==========================================
  // MÓDULO 02 · VARIÁVEIS E CONDIÇÕES (Aulas 05–08)
  // ==========================================
  {
    id: 'aula-05-guardando-valores-em-variaveis',
    slug: 'guardando-valores-em-variaveis',
    module: 'Módulo 02 · Variáveis e Condições',
    title: 'Aula 05 — Guardando Valores em Variáveis (const e let)',
    summary:
      'Aprenda a dar nome a informações com const e let e veja como atualizar valores ao longo do programa.',
    duration: '20 min',
    sections: [
      {
        heading: '1. O Que É uma Variável',
        body: 'Uma variável guarda um valor com um nome para você reutilizar depois sem ter que repetir o valor na mão.',
      },
      {
        heading: '2. Diferença Entre const e let',
        body: 'Use `const` quando o valor não vai ser reatribuído e `let` quando o valor vai mudar ao longo da execução.',
      },
      {
        heading: '3. Variáveis Mudando no Terminal',
        body: 'Rode `node aula-05.js` e observe como `pontos` muda de valor conforme o programa avança.',
        code: `// Arquivo: aula-05.js
// Execute no terminal com: node aula-05.js

const trilha = "Logica com JS"
let pontos = 0

pontos = pontos + 10
pontos = pontos + 5
console.log(trilha, "- Pontos:", pontos)

// Resultado esperado no terminal:
// Logica com JS - Pontos: 15`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Crie `let moedas = 20`, some `15` e depois subtraia `5`, imprimindo o resultado final. Dica: `moedas = moedas + 15`.',
      },
    ],
  },
  {
    id: 'aula-06-lendo-erros-no-terminal-sem-medo',
    slug: 'lendo-erros-no-terminal-sem-medo',
    module: 'Módulo 02 · Variáveis e Condições',
    title: 'Aula 06 — Como Ler Erros no Terminal Sem Travar',
    summary:
      'Entenda o que significam SyntaxError, ReferenceError e TypeError e use a linha do erro para corrigir com calma.',
    duration: '18 min',
    sections: [
      {
        heading: '1. Erro Não É Culpa Sua Nem Falha Definitiva',
        body: 'Ver erro no terminal faz parte do aprendizado diário. Em vez de apagar tudo, olhe o tipo do erro, a mensagem e o número da linha.',
      },
      {
        heading: '2. Três Erros Comuns de Iniciante',
        body: '`SyntaxError` costuma ser erro de escrita (falta aspa, parênteses ou chave). `ReferenceError` costuma ser nome de variável errado. `TypeError` ocorre quando tentamos usar um valor de um jeito inválido.',
      },
      {
        heading: '3. Testando no Terminal',
        body: 'Rode `node aula-06.js` para ver a execução normal funcionar primeiro.',
        code: `// Arquivo: aula-06.js
// Execute no terminal com: node aula-06.js

const mensagem = "Tudo certo por aqui"
console.log(mensagem)

// Resultado esperado no terminal:
// Tudo certo por aqui`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Altere `mensagem` no `console.log` para `mensgem` (de propósito), rode `node aula-06.js` para ver o `ReferenceError` e depois corrija de volta.',
      },
    ],
  },
  {
    id: 'aula-07-comparacoes-e-if-else',
    slug: 'comparacoes-e-if-else',
    module: 'Módulo 02 · Variáveis e Condições',
    title: 'Aula 07 — Decisões Com if, else if e else',
    summary:
      'Faça o código escolher caminhos diferentes com base em comparações como >=, <= e ===.',
    duration: '22 min',
    sections: [
      {
        heading: '1. Comparações Produzem true ou false',
        body: 'Comparações como `idade >= 18` ou `acertos === 5` respondem `true` (verdadeiro) ou `false` (falso) para o `if` decidir o que fazer.',
      },
      {
        heading: '2. Caminhos Com if / else if / else',
        body: 'O programa testa as condições de cima para baixo e executa o primeiro bloco que for verdadeiro.',
      },
      {
        heading: '3. Decisão na Prática no Terminal',
        body: 'Rode `node aula-07.js` e veja qual bloco executa para a nota informada.',
        code: `// Arquivo: aula-07.js
// Execute no terminal com: node aula-07.js

const nota = 7.5

if (nota >= 7) {
  console.log("Aprovado")
} else if (nota >= 5) {
  console.log("Recuperacao")
} else {
  console.log("Reprovado")
}

// Resultado esperado no terminal:
// Aprovado`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Mude `nota` para `6` e depois para `3`, salvando e rodando `node aula-07.js` em cada teste.',
      },
    ],
  },
  {
    id: 'aula-08-operadores-logicos-no-terminal',
    slug: 'operadores-logicos-no-terminal',
    module: 'Módulo 02 · Variáveis e Condições',
    title: 'Aula 08 — Combinando Regras Com && (E), || (OU) e ! (NÃO)',
    summary:
      'Aprenda a juntar mais de uma condição na mesma decisão sem se perder.',
    duration: '20 min',
    sections: [
      {
        heading: '1. && (E) e || (OU)',
        body: 'Com `&&`, todas as condições precisam ser `true`. Com `||`, basta uma condição ser `true` para o resultado ser `true`.',
      },
      {
        heading: '2. ! (NÃO) Inverte o Valor',
        body: 'Colocar `!` na frente de um booleano inverte `true` para `false` e `false` para `true`.',
      },
      {
        heading: '3. Regras Compostas no Terminal',
        body: 'Rode `node aula-08.js` e veja cada regra booleana respondendo no terminal.',
        code: `// Arquivo: aula-08.js
// Execute no terminal com: node aula-08.js

const temConta = true
const confirmouEmail = true

if (temConta && confirmouEmail) {
  console.log("Acesso liberado.")
} else {
  console.log("Acesso pendente.")
}

const ehSabado = false
const ehDomingo = true
if (ehSabado || ehDomingo) {
  console.log("Fim de semana!")
}

const pausado = false
console.log("Esta rodando?", !pausado)

// Resultado esperado no terminal:
// Acesso liberado.
// Fim de semana!
// Esta rodando? true`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Mude `confirmouEmail` para `false` e rode `node aula-08.js` para ver `"Acesso pendente."` aparecer.',
      },
    ],
  },

  // ==========================================
  // MÓDULO 03 · REPETIÇÕES E PRÁTICA (Aulas 09–11)
  // ==========================================
  {
    id: 'aula-09-repetindo-com-for-no-terminal',
    slug: 'repetindo-com-for-no-terminal',
    module: 'Módulo 03 · Repetições e Prática',
    title: 'Aula 09 — Repetindo Tarefas Com for',
    summary:
      'Veja como o laço for conta no terminal e acumula valores sem repetir código na mão.',
    duration: '22 min',
    sections: [
      {
        heading: '1. Como o for Funciona',
        body: 'O `for (let i = 1; i <= 5; i++)` define onde o contador começa, até quando continua e como avança a cada volta.',
      },
      {
        heading: '2. Somando em Uma Variável Acumuladora',
        body: 'Criar `let soma = 0` fora do `for` permite ir somando valores a cada repetição.',
      },
      {
        heading: '3. Contagem e Soma no Terminal',
        body: 'Rode `node aula-09.js` para ver a contagem e a soma total.',
        code: `// Arquivo: aula-09.js
// Execute no terminal com: node aula-09.js

for (let i = 1; i <= 5; i++) {
  console.log("Contagem:", i)
}

let soma = 0
for (let n = 1; n <= 5; n++) {
  soma += n
}
console.log("Soma de 1 a 5:", soma)

// Resultado esperado no terminal:
// Contagem: 1
// Contagem: 2
// Contagem: 3
// Contagem: 4
// Contagem: 5
// Soma de 1 a 5: 15`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Altere `n <= 5` na soma para `n <= 4` e confira se o total muda para `10`.',
      },
    ],
  },
  {
    id: 'aula-10-laco-while-e-controle',
    slug: 'laco-while-e-controle',
    module: 'Módulo 03 · Repetições e Prática',
    title: 'Aula 10 — Repetindo Com while e Evitando Loop Infinito',
    summary:
      'Entenda quando usar while e como garantir que a condição de parada aconteça.',
    duration: '20 min',
    sections: [
      {
        heading: '1. Como o while Funciona',
        body: 'O `while (condicao)` repete o bloco enquanto a condição continuar verdadeira.',
      },
      {
        heading: '2. Atenção ao Loop Infinito',
        body: 'Se nada dentro do `while` fizer a condição ficar falsa, ele repete sem parar. Se travar no terminal, aperte `Ctrl + C`.',
      },
      {
        heading: '3. Exemplo Com while no Terminal',
        body: 'Rode `node aula-10.js` e veja as tentativas diminuindo até acabar.',
        code: `// Arquivo: aula-10.js
// Execute no terminal com: node aula-10.js

let tentativas = 3

while (tentativas > 0) {
  console.log("Tentativa restante:", tentativas)
  tentativas--
}

console.log("Fim das tentativas.")

// Resultado esperado no terminal:
// Tentativa restante: 3
// Tentativa restante: 2
// Tentativa restante: 1
// Fim das tentativas.`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Crie `let energia = 4` e diminua `1` a cada volta com `energia--` até chegar a `0`.',
      },
    ],
  },
  {
    id: 'aula-11-pratica-guiada-logica-no-terminal',
    slug: 'pratica-guiada-logica-no-terminal',
    module: 'Módulo 03 · Repetições e Prática',
    title: 'Aula 11 — Prática Guiada: Resolvendo um Problema Passo a Passo',
    summary:
      'Treine quebrar um enunciado simples em partes antes de escrever o código que roda no terminal.',
    duration: '22 min',
    sections: [
      {
        heading: '1. Quebre o Problema Antes de Codar',
        body: 'Para contar números pares de `1` até `10`, divida em partes: percorrer de `1` a `10`, checar se o resto da divisão por `2` é `0` (`numero % 2 === 0`) e somar `1` no contador.',
      },
      {
        heading: '2. O Que Faz o Operador % ?',
        body: 'O `%` devolve o resto da divisão. Quando `numero % 2 === 0`, o número é par.',
      },
      {
        heading: '3. Resolução no Terminal',
        body: 'Rode `node aula-11.js` e confira a quantidade encontrada.',
        code: `// Arquivo: aula-11.js
// Execute no terminal com: node aula-11.js

let quantidadePares = 0

for (let numero = 1; numero <= 10; numero++) {
  if (numero % 2 === 0) {
    quantidadePares++
  }
}

console.log("Quantidade de pares de 1 a 10:", quantidadePares)

// Resultado esperado no terminal:
// Quantidade de pares de 1 a 10: 5`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Conte quantos números múltiplos de `3` existem de `1` até `15`. Dica: use `numero % 3 === 0`.',
      },
    ],
  },

  // ==========================================
  // MÓDULO 04 · LISTAS, FUNÇÕES E OBJETOS (Aulas 12–16)
  // ==========================================
  {
    id: 'aula-12-listas-com-arrays-no-terminal',
    slug: 'listas-com-arrays-no-terminal',
    module: 'Módulo 04 · Listas, Funções e Objetos',
    title: 'Aula 12 — Listas Com Arrays no Terminal',
    summary:
      'Guarde vários itens em um array, entenda que o índice começa em 0 e percorra a lista com for...of.',
    duration: '22 min',
    sections: [
      {
        heading: '1. Índice Começa em 0',
        body: 'Em um array `[...]`, o primeiro item fica na posição `0`, o segundo na `1`, e assim por diante.',
      },
      {
        heading: '2. Adicionando (.push) e Percorrendo (for...of)',
        body: 'Use `.push(...)` para adicionar um item no fim e `for...of` para ler cada item.',
      },
      {
        heading: '3. Lista na Prática no Terminal',
        body: 'Rode `node aula-12.js` e veja como os itens são acessados e exibidos.',
        code: `// Arquivo: aula-12.js
// Execute no terminal com: node aula-12.js

const itens = ["Caderno", "Caneta", "Notebook"]
console.log("Primeiro item:", itens[0])
console.log("Total de itens:", itens.length)

itens.push("Fone")
for (const item of itens) {
  console.log("-", item)
}

// Resultado esperado no terminal:
// Primeiro item: Caderno
// Total de itens: 3
// - Caderno
// - Caneta
// - Notebook
// - Fone`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Crie uma lista com 3 frutas e imprima cada uma com `for...of`.',
      },
    ],
  },
  {
    id: 'aula-13-funcoes-com-entrada-e-retorno',
    slug: 'funcoes-com-entrada-e-retorno',
    module: 'Módulo 04 · Listas, Funções e Objetos',
    title: 'Aula 13 — Funções Com Parâmetros e return',
    summary:
      'Agrupe lógica reutilizável em funções, passe valores de entrada e devolva resultados com return.',
    duration: '24 min',
    sections: [
      {
        heading: '1. Para Que Serve Uma Função?',
        body: 'Uma função agrupa um bloco de código com um nome para você reutilizar com valores diferentes sem copiar e colar.',
      },
      {
        heading: '2. Parâmetros e return',
        body: 'Parâmetros recebem os valores de entrada; `return` devolve o resultado para quem chamou a função.',
      },
      {
        heading: '3. Funções na Prática no Terminal',
        body: 'Rode `node aula-13.js` e observe o retorno sendo guardado em variáveis e impresso.',
        code: `// Arquivo: aula-13.js
// Execute no terminal com: node aula-13.js

function somar(a, b) {
  return a + b
}

function dobro(numero) {
  return numero * 2
}

console.log("Soma:", somar(4, 6))
const valor = dobro(12)
console.log("Dobro de 12:", valor)

// Resultado esperado no terminal:
// Soma: 10
// Dobro de 12: 24`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Crie uma função `triplo(n)` que retorne `n * 3` e teste no terminal com `triplo(5)`.',
      },
    ],
  },
  {
    id: 'aula-14-funcoes-e-decisoes-juntas',
    slug: 'funcoes-e-decisoes-juntas',
    module: 'Módulo 04 · Listas, Funções e Objetos',
    title: 'Aula 14 — Funções Que Tomam Decisões (if Dentro de Função)',
    summary:
      'Combine funções com return e if/else para criar regras reutilizáveis como classificar nota ou idade.',
    duration: '22 min',
    sections: [
      {
        heading: '1. Reaproveitando Decisões',
        body: 'Colocar um `if` dentro de uma função permite testar vários valores diferentes chamando a mesma função.',
      },
      {
        heading: '2. return Encerra a Função na Hora',
        body: 'Quando a função executa `return`, ela devolve o valor e sai imediatamente.',
      },
      {
        heading: '3. Função Com Condição no Terminal',
        body: 'Rode `node aula-14.js` e veja três cenários diferentes avaliados pela mesma função.',
        code: `// Arquivo: aula-14.js
// Execute no terminal com: node aula-14.js

function avaliarNota(nota) {
  if (nota >= 7) {
    return "Aprovado"
  }
  if (nota >= 5) {
    return "Recuperacao"
  }
  return "Reprovado"
}

console.log(avaliarNota(8.5))
console.log(avaliarNota(5.5))
console.log(avaliarNota(3))

// Resultado esperado no terminal:
// Aprovado
// Recuperacao
// Reprovado`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Crie `podeDirigir(idade)` que retorne `"Pode dirigir"` se `idade >= 18` e `"Ainda nao"` caso contrário.',
      },
    ],
  },
  {
    id: 'aula-15-objetos-para-organizar-dados',
    slug: 'objetos-para-organizar-dados',
    module: 'Módulo 04 · Listas, Funções e Objetos',
    title: 'Aula 15 — Objetos: Chave e Valor na Prática',
    summary:
      'Agrupe informações relacionadas de um mesmo item usando objetos e acesse propriedades no terminal.',
    duration: '20 min',
    sections: [
      {
        heading: '1. O Que É um Objeto?',
        body: 'Um objeto `{ chave: valor }` reúne vários dados de um mesmo assunto (como nome, aula atual e status de um estudante).',
      },
      {
        heading: '2. Lendo e Atualizando Propriedades',
        body: 'Use ponto (`.`) para acessar ou alterar o valor de uma propriedade.',
      },
      {
        heading: '3. Objetos no Terminal',
        body: 'Rode `node aula-15.js` para ver o acesso às propriedades e a atualização do objeto.',
        code: `// Arquivo: aula-15.js
// Execute no terminal com: node aula-15.js

const estudante = {
  nome: "Joao",
  aula: 15,
  ativo: true,
}

console.log(estudante.nome, "| Aula:", estudante.aula)
estudante.aula = 16
console.log("Atualizado:", estudante.aula)

// Resultado esperado no terminal:
// Joao | Aula: 15
// Atualizado: 16`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Crie `const curso = { titulo: "Logica JS", aulas: 16 }` e imprima `curso.titulo` e `curso.aulas`.',
      },
    ],
  },
  {
    id: 'aula-16-mini-projeto-no-terminal',
    slug: 'mini-projeto-no-terminal',
    module: 'Módulo 04 · Listas, Funções e Objetos',
    title: 'Aula 16 — Mini Projeto no Terminal: Boletim Completo',
    summary:
      'Junte objeto, array, laço de repetição, função e decisão em um script completo no terminal.',
    duration: '25 min',
    sections: [
      {
        heading: '1. Tudo Junto em Um Script',
        body: 'Aqui você combina objeto, array de notas, `for...of`, função com `return` e decisão em um único exemplo.',
      },
      {
        heading: '2. Experimente Sem Medo',
        body: 'Troque valores e veja como uma pequena mudança altera a saída do programa inteiro.',
      },
      {
        heading: '3. Boletim Rodando no Terminal',
        body: 'Rode `node aula-16.js` e veja o cálculo da média e a situação final.',
        code: `// Arquivo: aula-16.js
// Execute no terminal com: node aula-16.js

function calcularMedia(notas) {
  let soma = 0
  for (const nota of notas) {
    soma += nota
  }
  return soma / notas.length
}

const aluno = {
  nome: "Joao",
  notas: [8, 7, 9],
}

const media = calcularMedia(aluno.notas)
const status = media >= 7 ? "Aprovado" : "Recuperacao"

console.log(\`Aluno: \${aluno.nome} | Media: \${media.toFixed(1)} | Status: \${status}\`)

// Resultado esperado no terminal:
// Aluno: Joao | Media: 8.0 | Status: Aprovado`,
      },
      {
        heading: '4. Faça Você Mesmo',
        body: 'Adicione mais uma nota dentro de `aluno.notas` e rode `node aula-16.js` novamente.',
      },
    ],
  },
]

export function getLessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.slug === slug)
}