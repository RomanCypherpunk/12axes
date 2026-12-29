---
name: 12axes-design
description: Padrão de design do 12 Axes. Use sempre que criar, refazer ou revisar algo visual do projeto, como página, seção, componente, botão, ícone, cor, fonte, espaçamento, modo escuro, versão de celular ou card, e para checar se um design está dentro do padrão.
---

# Design do 12 Axes

O padrão completo está em [references/padrao-de-design.md](references/padrao-de-design.md). Leia o arquivo inteiro antes de criar ou avaliar qualquer tela. Ele manda sobre o seu gosto e sobre padrões de bibliotecas.

## Regras que nunca mudam

- A marca não muda sem pedido do autor: logo, paleta, Sora e Poppins, cores das ideologias, arquétipos, bússola e desenho dos cards.
- Só os valores do padrão: 8 tamanhos de fonte, 9 espaços, 3 cantos e a pílula, 3 alturas de botão, 2 sombras.
- Nada de maiúsculas espaçadas, número decorativo, faixa colorida na borda, caixa dentro de caixa, degradê, vidro fosco, seta decorativa ou seção que aparece ao rolar.
- Se o padrão não atender ao caso, pare e proponha a mudança no documento. Não crie exceção na tela.

## Criar ou refazer

1. Veja a tela atual em 1440 e 390 de largura, por captura. Sem ver, não opine sobre o visual.
2. Diga em poucas linhas o que a pessoa precisa entender primeiro, o que está repetido e o que muda. Se for a estrutura de uma página inteira, espere aprovação.
3. Confira se as variáveis da seção 17 existem em `frontend/src/styles/tokens.css`. Se não, acrescente o bloco.
4. Reaproveite componente existente. Construa uma seção por vez, com conteúdo real do catálogo.
5. Não remova informação sem avisar. Texto novo entra em todos os idiomas.

## Checar antes de entregar

Faça sempre, sem esperar o autor pedir.

1. No repositório, rode a checagem automática, com o caminho desta skill: `node <pasta-da-skill>/scripts/design-check.mjs`. Ela lê só o que mudou no CSS e no TSX. Corrija tudo que aparecer.
2. Tire capturas em 360, 720 e 1440 de largura, no claro e no escuro, e olhe cada uma. Procure texto cortado, sobreposição, rolagem lateral e vazio sem função.
3. Passe por todos os itens da seção 18. A checagem automática não vê hierarquia, repetição nem texto.
4. Corrija cada "não" e confira de novo.
5. Entregue o antes e depois e feche com este resumo:

```
Dentro do padrão: sim ou não
Corrigido na checagem: ...
Fora do padrão e por quê: ...
```

Se não deu para rodar a checagem ou tirar capturas, diga isso no resumo. Não afirme que conferiu o que não viu.

## Revisar um design pronto

Liste os problemas do mais grave para o menos grave, com lugar, regra quebrada e correção. Só altere depois que o autor escolher.

## Opções da checagem

- `--base origin/main` compara o branch inteiro com o `main`.
- `--tudo` conta o que ainda falta migrar no projeto. O código antigo tem muitas ocorrências: isso é esperado.
- Exceção justificada: comentário `/* design: motivo */` na mesma linha.
