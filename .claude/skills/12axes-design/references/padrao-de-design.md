# 12 Axes: padrão de design

Versão 1.0, dezembro de 2026. Vale para home, quiz, resultado, wiki, comparativo, relatório e cards.

Como usar: os valores daqui são os únicos permitidos em CSS novo. Se um caso não couber, a mudança é proposta neste arquivo primeiro e só depois vai para a tela. Exceção solta é como as variações começaram.

Sumário: 1 O que não muda · 2 Regras contra cara de IA · 3 Limites medíveis · 4 Texto · 5 Cor · 6 Tipografia · 7 Espaço e forma · 8 Botões · 9 Campos, abas e filtros · 10 Ícones · 11 Painéis e listas · 12 Gráficos · 13 Imagens · 14 Movimento, estados e acesso · 15 Telas · 16 Cards · 17 Variáveis · 18 Lista de conferência · 19 Anexo de ícones

## 1. O que não muda

A marca já é reconhecida. Nada desta lista muda sem pedido explícito do autor.

- Logo: 12 em Sora 800 e axes em Poppins 400, sem símbolo.
- Papel, floresta, carmim e tinta como cores do site.
- Sora em títulos e números, Poppins no resto.
- O resultado assume a cor da ideologia da pessoa.
- Ilustrações dos arquétipos e dos países ideais.
- Bússola colorida e barras de eixo com dois polos.
- Card de resultado: fundo na cor da ideologia, foto com bloco sólido embaixo.

## 2. Regras contra cara de IA

Uma página parece gerada quando ninguém decidiu nada e o padrão da ferramenta ficou.

| Não usar | Usar no lugar |
|---|---|
| Rótulo em maiúsculas espaçadas acima do título | Só o título. Se o tema for necessário, uma palavra em Poppins 500, 16px, caixa normal |
| Número decorativo: 01, 02, 03 | Número só quando a ordem importa: ranking, pergunta 5 de 36 |
| Faixa colorida na lateral ou no topo do card | Fundo inteiro no pastel, ou nenhum destaque |
| Grade de cards iguais com ícone, título e frase | Mostrar a coisa em si (resultado, eixo, pergunta) ou uma lista com linhas |
| Caixa dentro de caixa | No máximo um nível. Dentro do painel, linha e espaço |
| Degradê em botão, card ou fundo | Cor sólida. Degradê só na bússola |
| Selo em pílula para qualquer informação | Texto. Pílula é só botão, busca e filtro |
| Seta em todo botão | Verbo e objeto. Seta só para voltar ou sair do site |
| Sombra suave em todos os cards | Borda de 1px. Sombra só no que flutua |
| Seções que sobem ou esmaecem ao rolar | Conteúdo parado. Movimento só na barra que mede e na resposta ao toque |
| Vidro fosco, brilho, contorno duplo | Superfície sólida |
| Emoji ou ícone de duas cores | Um dos dois desenhos de ícone da seção 10 |

## 3. Limites medíveis

| Em cada tela | Limite |
|---|---|
| Tamanhos de fonte | 8 no total, 4 por seção |
| Tamanho mínimo | 14px; 12px só dentro de gráfico |
| Botão principal visível ao mesmo tempo | 1 |
| Níveis de caixa | 1 |
| Cores de destaque fora de gráfico | 2: floresta e a cor da ideologia |
| Mesma informação repetida | 0 vezes |
| Botões de compartilhar no resultado | 1 por capítulo, 4 por página |
| Texto corrido por linha | 45 a 75 caracteres, até 640px |
| Palavras em maiúsculas por estilo | 0 |
| Contraste | 4,5 em texto; 3 em título de 22px ou mais e em controle |

## 4. Texto

Direto e informativo, sem entusiasmo de propaganda e sem promessa que o teste não cumpre.

| Situação | Evitar | Escrever |
|---|---|---|
| Título de seção | DESCUBRA SEU POTENCIAL POLÍTICO | O que te distingue |
| Promessa | Síntese do seu pensamento com 100% de precisão | Mais perguntas, resultado mais preciso |
| Botão | Vamos lá!, Quero ver o meu resultado | Começar o teste, Compartilhar resultado |
| Porcentagem | 98% match | 98% compatível, ou só 98% ao lado do nome |
| Vazio | Ops! Nada por aqui | Nenhuma ideologia com esse filtro. Limpar filtros |
| Erro | Algo deu errado | Não foi possível carregar a comparação. Tentar de novo |
| Tema sensível | Você é um extremista | Sua ideologia mais próxima fica na extrema direita |

- Caixa normal em tudo: títulos, botões, abas e rodapé.
- Botão com verbo no infinitivo e objeto. O nome é o mesmo no botão, na janela e no aviso.
- Todo número vem do catálogo ou do cálculo.
- Texto novo entra em todos os idiomas de `frontend/src/i18n/`.

## 5. Cor

### Base

| Nome | Claro | Escuro | Uso |
|---|---|---|---|
| Papel | `#F4F1E8` | `#121513` | Fundo de todas as páginas |
| Superfície | `#FBF9F3` | `#1A1E1B` | Painel, campo e menu |
| Neutro | `#ECE8DC` | `#232824` | Faixa alternada, botão desativado |
| Borda | `#E2DDCF` | `#2D332F` | Linhas e contornos de 1px |
| Tinta | `#101010` | `#F4F1E8` | Títulos e texto |
| Texto suave | `#5B5A55` | `#A9A79C` | Texto de apoio |
| Floresta | `#102E24` | `#287153` no botão, `#5FB08E` em texto | Ação principal e faixas escuras |
| Carmim | `#880912` | `#E0626B` | Destaque de título, erro e discordância |

### Apoio

| Nome | Valor | Uso |
|---|---|---|
| Floresta ativa | `#1B4234` | Botão principal com o cursor em cima, bloco sobre faixa floresta |
| Floresta clara | `#DDE7E1` | Opção com o cursor em cima |
| Sobre escuro | `#BFD1C6` | Texto de apoio na floresta |
| Rosa sobre escuro | `#E7A9A4` | Destaque na floresta |

Não usar branco puro, preto puro nem o cinza `#9C988C` em texto (contraste 2,6). No máximo duas faixas floresta por página.

### Ideologias

O resultado e o perfil usam um único par, em `--cat` (base) e `--cat-bg` (pastel).

| Família | Base | Pastel | Contraste entre os dois |
|---|---|---|---|
| Esquerda radical | `#830214` | `#ECD5D8` | 7,6 |
| Esquerda | `#035732` | `#D5ECE2` | 7,0 |
| Centro | `#4B5058` | `#DDE0E3` | 6,1 |
| Direita | `#2D4778` | `#D6E0F2` | 6,9 |
| Extrema direita | `#001743` | `#D5DAE6` | 12,5 |
| Terceira posição | `#4B2A63` | `#E2D5EC` | 8,3 |
| Libertário | `#946201` | `#F0E4C8` | 4,2 |
| Anarquismo | `#2B2B2B` | `#E2DFD8` | 10,6 |
| Neorreação | `#2B2B2B` | `#F0E4C8` | 11,2 |

- Topo do resultado e card: fundo na base, porcentagem no pastel, texto em papel.
- Bloco de destaque: fundo no pastel, título e ícone na base, texto em tinta.
- Lista com várias famílias: só um ponto ou barra pequena na base.
- Outras ideologias do resultado e do perfil (até quatro): bloco cheio na base de cada família, texto em papel, porcentagem no pastel. A mais distante, no pastel.
- Libertário tem contraste abaixo de 4,5 no pastel: base só em título de 22px ou mais.
- Neorreação é a exceção já existente em `ideologyColors.ts`, para oito ideologias.

### Eixos

Cor do polo só na barra e no símbolo. No texto, tinta ou texto suave: metade destas cores não tem contraste para letra pequena.

| Eixo | Polo esquerdo | Polo direito |
|---|---|---|
| Estrutura | Descentralização `#2F6DC0` | Centralização `#CF5A22` |
| Representação | Democracia `#12907F` | Autocracia `#B02556` |
| Poder | Ordem `#3C5A80` | Liberdade `#AD7A06` |
| Imigração | Assimilação `#CC3456` | Multicultura `#6A45C0` |
| Diplomacia | Militarismo `#6A8425` | Pacifismo `#2D86C8` |
| Intervenção | Não intervenção `#3F8E5C` | Intervenção `#B94A16` |
| Economia | Público `#D43A28` | Privado `#8E6516` |
| Controle | Regulação `#8A3AA0` | Livre mercado `#1A8A56` |
| Comércio | Protecionismo `#9C5E2A` | Livre comércio `#0E86B0` |
| Religião | Secular `#C65E0E` | Religioso `#3B50B5` |
| Moral | Progressismo `#D23E84` | Tradicionalismo `#74502C` |
| Tecnologia | Tecnologia `#5376B0` | Natureza `#4E9020` |

### Escala de resposta

| Resposta | Em repouso | Escolhida | Repouso no escuro |
|---|---|---|---|
| Discordo totalmente | `#EBC3C6` | `#880912` | `#5A1E23` |
| Discordo | `#F3DEDF` | `#A8333B` | `#3D2224` |
| Neutro ou depende | `#E5E0D2` | `#5B5A55` | `#2D332F` |
| Concordo | `#D6E5DC` | `#2F6D52` | `#1F3A2E` |
| Concordo totalmente | `#B4D0C1` | `#102E24` | `#265442` |

### Modo escuro

O mesmo desenho com outros valores, em `html[data-quiz-theme="dark"]`. Nenhum contorno, brilho ou sombra a mais. Cores de ideologia e eixo não mudam em bloco preenchido; em texto sobre fundo escuro, usar o pastel.

## 6. Tipografia

| Estilo | Fonte | Desktop | Celular | Linha | Letras | Uso |
|---|---|---|---|---|---|---|
| Destaque | Sora 600 | 64 | 44 | 1,03 | -0,035em | Título da home, nome da ideologia |
| Título 1 | Sora 600 | 48 | 34 | 1,1 | -0,03em | Título de página e de faixa |
| Título 2 | Sora 600 | 34 | 28 | 1,15 | -0,028em | Título de seção, pergunta do quiz |
| Título 3 | Sora 600 | 22 | 20 | 1,25 | -0,015em | Nome em card, título de painel |
| Texto grande | Poppins 400 | 18 | 16 | 1,6 | 0 | Abertura de seção |
| Texto | Poppins 400 | 16 | 16 | 1,6 | 0 | Parágrafo, botão, campo, lista |
| Apoio | Poppins 400 | 14 | 14 | 1,5 | 0 | Legenda, data, dado secundário |
| Gráfico | Poppins 500 | 12 | 12 | 1,3 | 0 | Só em bússola, mapa e gráfico |

- Porcentagem em Sora 700, nos tamanhos 48, 34 ou 22.
- Poppins 500 em rótulo e filtro, 600 em botão, aba ativa e ênfase. Poppins 700 e 800 não são carregadas.
- Sora 800 só no 12 do logo.
- Declarar em rem. Alinhar à esquerda; centralizar só número dentro de gráfico.
- Fontes servidas pelo próprio projeto, nunca pelo Google Fonts.

Troca do tamanho antigo: 50 a 68 vira 64; 37 a 48 vira 48; 26 a 34 vira 34; 19 a 24 vira 22; 17 e 18 viram 18; 15 e 16 viram 16; 13 a 14,5 vira 14; 9 a 12,5 vira 14 (ou 12 em gráfico).

## 7. Espaço e forma

Espaços permitidos: 4, 8, 12, 16, 24, 32, 48, 64 e 96.

| Uso | Medida |
|---|---|
| Ícone e texto | 8 |
| Itens da mesma lista, botões lado a lado | 12 |
| Dentro de painel | 16 no celular, 32 no desktop |
| Entre cards | 16 no celular, 24 no desktop |
| Título e conteúdo da seção | 32 |
| Entre seções | 64 no celular, 96 no desktop |
| Margem lateral da página | 16 no celular, 24 no desktop |

Quebras de tela: 720, 980 e 1260, e nenhuma outra. Conteúdo até 1152px. A altura da seção é a do conteúdo, nunca a da tela.

| Forma | Valor | Uso |
|---|---|---|
| Canto pequeno | 8 | Bandeira, miniatura, segmento de barra |
| Canto médio | 14 | Campo, linha selecionada, foto pequena |
| Canto grande | 24 | Painel, card, foto grande, janela |
| Pílula | 999 | Botão, busca, filtro |
| Círculo | 50% | Foto de pessoa em lista e símbolo |
| Linha | 1px na cor borda | Separar itens e contornar painel |
| Contorno | 1,5px em tinta | Só botão secundário |
| Sombra flutuante | `0 16px 40px -16px rgb(16 16 16 / .28)` | Menu, janela, aviso |
| Sombra de objeto | `0 24px 56px -20px rgb(16 16 16 / .45)` | Só o card de resultado mostrado como imagem |

Canto interno é o externo menos o espaço entre eles.

## 8. Botões

| Medida | Grande | Médio | Pequeno |
|---|---|---|---|
| Altura | 56 | 48 | 40 |
| Lateral | 28 | 24 | 18 |
| Letra, Poppins 600 | 16 | 16 | 14 |
| Ícone | 20 | 20 | 18 |
| Ícone e texto | 8 | 8 | 8 |
| Largura mínima | 160 | 120 | 88 |

| Tipo | Aparência | Regra |
|---|---|---|
| Principal | Floresta com texto papel | Um visível por vez |
| Ideologia | `--cat` com texto papel | Só compartilhar, grande ou médio |
| Secundário | Contorno de 1,5px em tinta, fundo transparente | Ação ao lado da principal |
| Texto | Sublinhado de 1,5px | Ação leve: ver mais, limpar |

- Cursor em cima: a cor escurece um passo; o secundário ganha tinta a 6% no fundo.
- Toque: escala 0,98 por 120ms. Foco: anel carmim de 3px, a 3px do botão.
- Desativado: fundo neutro, texto suave.
- Carregando: o texto muda e a largura fica fixa.
- No celular, o principal ocupa a linha toda, e o pequeno tem 44px de área de toque.

## 9. Campos, abas e filtros

- Campo: altura 48, letra 16, canto 14, borda de 1px, fundo superfície. Rótulo visível em cima, 14px, caixa normal. Busca em pílula com lupa.
- Erro: contorno carmim de 1,5px e frase embaixo dizendo como corrigir.
- Abas: texto com linha de 3px sob a ativa. Não usar pílula dentro de pílula.
- Filtro: pílula de 40. Ligado fica floresta e ganha o x.
- Chave liga e desliga: 40 por 24, floresta quando ligada.

## 10. Ícones

| Desenho | Significa | Regra |
|---|---|---|
| Linha | Ação ou assunto neutro, inclusive os 12 eixos antes da resposta | Traço de 2px, pontas redondas, sem preenchimento |
| Cheio | Posição política: polo, valor, religião | Uma cor, sem contorno |

Os dois nunca se misturam no mesmo grupo. No quiz, mostrar o eixo em linha, nunca o polo: o polo entrega o que a resposta significa.

- Grade única de 24 com área útil de 20. Formas: círculo 20, quadrado 18, vertical 16 por 20, horizontal 20 por 16.
- Tamanhos: 16 em filtro, 20 em botão e lista, 24 ao lado da barra e dentro do círculo de 48.
- Círculo do símbolo: fundo em `--cat`, desenho em `--cat-bg`.
- Ajustar um desenho existente: medir a caixa real, escalar até a área chegar a 18 por 18 sem passar de 20 no lado maior, centralizar. Fatores no anexo.
- Ícone novo precisa ser reconhecido em 20px, em uma cor. Conferir a licença antes de incluir.

Hoje 22 desenhos servem a 69 valores. Propostas para os grupos mais confusos:

| Desenho fica com | Os outros recebem |
|---|---|
| Bandeira: nacionalismo | Étnico: árvore com raízes. Cultural: máscara de teatro. Econômico: bandeira sobre fábrica. Patriotismo: brasão. Protecionismo: portão |
| Balança: legalismo | Moderado: nível de bolha. Pragmatismo: chave ajustável. Realismo: peça de xadrez. Neutralidade: círculo ao meio |
| Foice e martelo: marxismo | Socialismo: punho com rosa. De Estado: engrenagem com prédio. De mercado: engrenagem com cesta |
| Globo: liberalismo | Clássico: tocha. Keynesiano: curva de gráfico. Pragmático: ponte |
| Átomo: secularismo | Ateísmo: círculo vazio. Conservadorismo secular: coluna |
| A no círculo: anarquismo | Anarcocapitalismo: cifrão com corrente partida |
| Mão: progressismo social | Progressismo: seta em degraus. Anticolonial: grilhão aberto |

## 11. Painéis e listas

A maior parte do conteúdo não precisa de caixa: título, espaço e linha resolvem.

- Painel: superfície com borda de 1px, canto 24. Só quando há ação própria, como formulário ou demonstração.
- Destaque: fundo no pastel, sem borda. No máximo um por capítulo. Exceção: no resultado, as leituras da bússola e os valores ficam cada um num bloco cheio na base da ideologia, com texto papel.
- Foto: imagem em cima, reta embaixo, bloco sólido com número e nome.
- Lista, para quatro itens ou mais: linha de 1px entre eles, foto de 44, nome em 16, dado à direita em Sora 700. Sem card por item e sem barra que repete a porcentagem.

## 12. Gráficos

- Barra de eixo: trilho de 8, marcador de 20 com borda de 4, centro sempre marcado. A cor preenche do centro até o valor. O lado vencedor fica em Poppins 600.
- Porcentagem: 48 para a ideologia, 34 em foto e destaque, 22 em lista. Sem casa decimal e sem anel.
- Bússola: cores e quadrantes não mudam. Linhas do centro com 2px, nomes em 12px. Você é um X branco num quadrado na cor da ideologia; outra pessoa entra com a foto redonda.

## 13. Imagens

| Tipo | Proporção | Tratamento |
|---|---|---|
| Arquétipo e país ideal | 4:5 | Canto 24, nome fora da imagem |
| Retrato | 4:5 em destaque, círculo de 44 em lista | Rosto no terço de cima, sem filtro de cor |
| Bandeira | 3:2 | Canto 8, borda de 1px, nunca esticada. Circular só em idioma e região |
| Logo de partido | Livre | Sobre superfície clara, margem de 16%, sem recorte |
| Sem foto | Igual ao retrato | Iniciais em Sora 600 sobre o pastel |

Texto nunca vai em cima da imagem.

## 14. Movimento, estados e acesso

| Movimento | Duração | Curva |
|---|---|---|
| Cursor em cima, mudança de cor | 120ms | ease-out |
| Abrir menu, aba, painel, janela | 220ms | `cubic-bezier(.22, 1, .36, 1)` |
| Barra de eixo indo ao valor, uma vez | 900ms | `cubic-bezier(.16, .84, .28, 1)` |
| Troca de pergunta | 220ms | ease-out, só opacidade |

| Estado | Como aparece |
|---|---|
| Carregando | Blocos neutros parados. Acima de 2 segundos, uma frase dizendo o que está sendo calculado |
| Vazio | Uma frase e a ação que resolve |
| Erro | Frase em carmim no lugar do conteúdo e botão Tentar de novo. O resto da página funciona |
| Selecionado | Fundo floresta e texto papel |
| Desativado | Fundo neutro e texto suave |

- Foco visível em tudo que clica. Escape fecha janela.
- Alvo de toque de 44 por 44, com 8 entre alvos.
- Com `prefers-reduced-motion`, tudo parado.

## 15. Telas

**Home.** Título em destaque, três versões do teste em um bloco com uma recomendada, exemplo real de resultado, uma pergunta de verdade para responder, eixos em lista, espectro em uma peça só, arquétipos, perguntas frequentes.

**Quiz.** Pergunta direto na página, sem card. Assunto neutro com ícone de linha. Respostas em escala, lado a lado no desktop (do discordo ao concordo) e empilhadas perto do polegar no celular. Só Avançar é botão cheio. Progresso em 12 partes.

**Resultado.** Quatro capítulos, cada um com layout próprio. Nenhuma informação sai do site.

| Capítulo | Reúne |
|---|---|
| Quem você é | Topo na cor da ideologia, arquétipo, o que te distingue, card |
| No que acredita | 12 eixos, bússola, valores, conflitos globais |
| Com quem combina | Personalidades, países, partidos, eleições, ideologias, espectros, livros, em abas |
| Compare | Outra pessoa, catálogo, relatório completo |

Menu lateral com os quatro capítulos, sem contador e sem caixa. Um botão de compartilhar por capítulo.

**Wiki.** Perfil com três capítulos, reaproveitando os do resultado. Listas de ideologias são sóbrias, com um ponto na cor do espectro no menu e no título de cada grupo e a linha divisória na mesma cor. Valores viram lista de três colunas.

**Cabeçalho.** Um só para app e wiki: logo, busca, idioma, tema, botão principal e menu.

## 16. Cards de compartilhamento

Linguagem própria, em 1080 por 1920. Só aqui as maiúsculas espaçadas são permitidas: nome da seção, família e chamada do rodapé.

| Parte | Medida |
|---|---|
| Margem | 64 |
| Logo e nome da seção | 58 e 30 |
| Ideologia | 66, Sora 600 |
| Porcentagem | 64, Sora 700 |
| Nome | 40 a 46, Sora 600 |
| Menor texto | 24 |
| Canto do bloco | 36 |
| Espaço entre blocos | 20 |
| QR | 132, na cor do texto |

Foto termina reta, sem degradê. Um círculo de cor no canto de cima.

## 17. Variáveis

Ficam em `frontend/src/styles/tokens.css`. Se ainda não existirem no projeto, acrescentar este bloco no fim do arquivo antes de usar. As cores base (`--papel`, `--superficie`, `--neutro`, `--borda`, `--tinta`, `--texto-suave`, `--floresta`, `--carmim`, `--cat`, `--cat-bg`) e as fontes (`--font-display`, `--font-body`) já existem.

```css
:root {
  --floresta-ativa: #1B4234;
  --floresta-clara: #DDE7E1;
  --sobre-escuro: #BFD1C6;
  --rosa-sobre-escuro: #E7A9A4;

  --t-destaque: 4rem;
  --t-1: 3rem;
  --t-2: 2.125rem;
  --t-3: 1.375rem;
  --t-grande: 1.125rem;
  --t-base: 1rem;
  --t-apoio: 0.875rem;
  --t-grafico: 0.75rem;

  --e-1: 4px;
  --e-2: 8px;
  --e-3: 12px;
  --e-4: 16px;
  --e-5: 24px;
  --e-6: 32px;
  --e-7: 48px;
  --e-8: 64px;
  --e-9: 96px;

  --r-p: 8px;
  --r-m: 14px;
  --r-g: 24px;
  --r-pilula: 999px;

  --traco: 1px solid var(--borda);
  --flutua: 0 16px 40px -16px rgb(16 16 16 / 0.28);
  --objeto: 0 24px 56px -20px rgb(16 16 16 / 0.45);

  --b-g: 56px;
  --b-m: 48px;
  --b-p: 40px;

  --rapido: 120ms;
  --normal: 220ms;
  --medida: 900ms;
  --sai: cubic-bezier(0.22, 1, 0.36, 1);
  --assenta: cubic-bezier(0.16, 0.84, 0.28, 1);
}

@media (max-width: 719px) {
  :root {
    --t-destaque: 2.75rem;
    --t-1: 2.125rem;
    --t-2: 1.75rem;
    --t-3: 1.25rem;
    --t-grande: 1rem;
  }
}

html[data-quiz-theme="dark"] {
  --floresta-ativa: #348264;
  --floresta-clara: #1E3329;
}
```

## 18. Lista de conferência

Um "não" já é motivo para ajustar.

**Conteúdo**
- [ ] O título diz o assunto em poucas palavras
- [ ] Nenhum rótulo ou frase repete o título
- [ ] Todo número tem origem
- [ ] Os botões dizem verbo e objeto
- [ ] Não há promessa que o teste não cumpre

**Texto**
- [ ] Só os oito tamanhos, no máximo quatro por seção
- [ ] Nada abaixo de 14px fora de gráfico
- [ ] Nenhuma palavra em maiúsculas por estilo
- [ ] Contraste de 4,5 ou mais

**Forma**
- [ ] Cantos de 8, 14, 24 ou pílula
- [ ] Espaços da lista de nove medidas
- [ ] Nenhuma caixa dentro de caixa
- [ ] Sombra só no que flutua
- [ ] Nenhum degradê fora da bússola

**Ação**
- [ ] Um botão principal visível por vez
- [ ] Alturas de 56, 48 ou 40
- [ ] Sem seta decorativa
- [ ] Foco visível pelo teclado
- [ ] Área de toque de 44 no celular

**Marca**
- [ ] Só um par de cores de ideologia na tela, exceto em gráfico ou lista de famílias
- [ ] Ícone de linha para ação, cheio para posição
- [ ] Símbolo na grade de 24
- [ ] Bandeira em 3:2
- [ ] Arquétipo sem texto em cima

**Prova final**
- [ ] Abre bem em 360, 720 e 1440 de largura
- [ ] Funciona no modo escuro
- [ ] Funciona com texto 40% maior, como em alemão
- [ ] Sem o logo, ainda parece 12 Axes
- [ ] Dá para dizer o que é mais importante em 3 segundos

## 19. Anexo: escala de cada símbolo

Fator para levar o desenho atual à grade única, partindo dele encaixado em 24 por 24. Depois, centralizar.

| Tipo | Símbolo | Fator |
|---|---|---|
| polo | estrutura (esquerda) | 0.83 |
| polo | estrutura (direita) | 0.75 |
| polo | representacao (esquerda) | 0.80 |
| polo | representacao (direita) | 0.95 |
| polo | poder (esquerda) | 0.87 |
| polo | poder (direita) | 0.85 |
| polo | imigracao (esquerda) | 0.84 |
| polo | imigracao (direita) | 0.91 |
| polo | diplomacia (esquerda) | 0.75 |
| polo | diplomacia (direita) | 0.75 |
| polo | intervencao (esquerda) | 0.93 |
| polo | intervencao (direita) | 0.83 |
| polo | economia (esquerda) | 0.75 |
| polo | economia (direita) | 0.89 |
| polo | controle (esquerda) | 0.86 |
| polo | controle (direita) | 0.90 |
| polo | comercio (esquerda) | 1.13 |
| polo | comercio (direita) | 0.90 |
| polo | religiao (esquerda) | 0.80 |
| polo | religiao (direita) | 0.83 |
| polo | moral (esquerda) | 0.94 |
| polo | moral (direita) | 0.75 |
| polo | tecnologia (esquerda) | 0.82 |
| polo | tecnologia (direita) | 0.80 |
| valor | socialismo-de-mercado, marxismo, socialismo-estatal, socialismo-classico, socialismo, socialismo-de-estado | 0.82 |
| valor | desenvolvimentismo | 1.00 |
| valor | liberalismo-social, social-democracia, terceira-via | 0.88 |
| valor | pragmatismo, moderado, legalismo, neutralidade-politica, conservadorismo-progressista, neutralidade-tecnologica, realismo-politico | 0.83 |
| valor | sindicalismo, trabalhismo, industrialismo-socialista | 0.91 |
| valor | distributismo, social-distributismo, distributismo-de-mercado | 0.86 |
| valor | liberalismo, liberalismo-classico, liberalismo-keynesiano, liberalismo-pragmatico | 0.90 |
| valor | ordoliberalismo | 0.87 |
| valor | liberal-desenvolvimentismo | 0.94 |
| valor | protecionismo, nacionalismo, nacionalismo-economico, nacionalismo-cultural, patriotismo, nacionalismo-modernizador, nacional-liberalismo, nacionalismo-etnico | 1.13 |
| valor | corporativismo | 0.90 |
| valor | liberalismo-austriaco | 0.90 |
| valor | conservadorismo-secular, ateismo-moderado, ateismo-tradicionalista, secularismo | 0.90 |
| valor | progressismo-religioso, tradicionalismo-universalista | 0.84 |
| valor | progressismo, progressismo-social, nacionalismo-anticolonial | 1.04 |
| valor | autocracia | 0.88 |
| valor | anarquismo, anarcocapitalismo | 0.83 |
| valor | minarquismo | 0.80 |
| valor | democracia, democracia-direta | 0.79 |
| valor | conselhos | 0.78 |
| valor | monarquismo-absoluto | 0.82 |
| valor | tecnocracia, transhumanismo | 0.80 |
| valor | federalismo | 0.88 |
| valor | confederalismo | 0.95 |
| valor | hipercentralismo | 0.80 |
| valor | centralismo, unitarismo | 0.75 |
| valor | regionalismo | 0.90 |
| valor | comunalismo | 0.95 |
| valor | patchwork | 0.92 |
| valor | libertarianismo, objetivismo | 0.85 |
| valor | liberalismo-social-civil | 0.83 |
| valor | paternalismo | 0.90 |
| valor | securitismo | 0.83 |
| valor | regimentalismo | 0.90 |
| valor | totalismo | 0.83 |
| valor | moralismo | 0.95 |
| valor | municipalismo | 0.85 |
| valor | neocameralismo | 0.98 |
| valor | aristocracia | 0.75 |
| valor | imperialismo | 0.77 |
| valor | intervencionismo | 0.81 |
| valor | globalismo, internacionalismo | 0.75 |
| valor | colonialismo | 0.75 |
| valor | atlantismo | 0.99 |
| valor | eurasianismo | 0.90 |
| valor | pan-islamismo | 0.76 |
| valor | partocracia | 0.83 |
| valor | stratocracia | 0.93 |
| valor | anarco-monarquismo | 0.95 |
| valor | fascismo | 0.75 |
| valor | conservadorismo-liberal, liberalismo-conservador | 0.90 |
| valor | paleoconservadorismo, nietzschianismo | 0.83 |
| valor | iluminismo | 0.95 |
| valor | conservadorismo, conservadorismo-tradicionalista | 0.75 |
| valor | progressismo-assimilacionista | 0.88 |
| valor | modernismo-reacionario | 0.75 |
| valor | neorreacionarismo | 0.93 |
| valor | reacionarismo | 0.80 |
| valor | cameralismo | 0.90 |
| valor | feudalismo | 0.82 |
| valor | georgismo | 0.94 |
| valor | agrarianismo | 0.87 |
| valor | industrialismo-nacional, industrialismo-capitalista, industrialismo | 0.90 |
| valor | modernismo | 0.75 |
| valor | tecnocapitalismo | 0.82 |
| valor | cybercomunismo | 0.80 |
| valor | nacionalismo-civico | 0.90 |
| valor | mercantilismo | 0.80 |
| valor | mutualismo | 0.92 |
| valor | capitalismo-de-estado | 0.83 |
| valor | comunitarismo, cosmopolitismo, multiculturalismo | 0.83 |
| valor | tribalismo, ambientalismo | 0.93 |
| valor | individualismo | 0.97 |
| valor | nacionalismo-regional | 0.86 |
| valor | neutralidade-armada | 0.90 |
| valor | pacifismo | 0.75 |
| valor | isolacionismo | 0.94 |
| valor | primitivismo | 0.90 |
| valor | aceleracionismo | 1.33 |
| valor | socialismo-internacionalista | 0.75 |
| valor | nao-intervencionismo | 0.93 |
