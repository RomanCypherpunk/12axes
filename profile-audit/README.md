# Auditoria pergunta-a-pergunta dos perfis (12axes)

Este diretório contém o processo de auditoria/reauditoria dos perfis de **personalidades**,
**ideologias** e **países** do projeto 12axes nos 12 eixos políticos (240 perguntas no total: 20
por eixo).

Se você é uma IA retomando este trabalho numa sessão nova, **leia este arquivo inteiro antes de
fazer qualquer coisa**. Ele é autossuficiente: não é preciso ler nenhum outro arquivo do repositório
para entender o processo, só os listados abaixo.

## Por que isso existe

Perfis antigos foram auditados com atalhos (respostas copiadas entre perfis parecidos, ou geradas
por um modelo fraco) e ficaram com qualidade ruim. O processo atual reaudita cada perfil do zero,
de forma isolada, respondendo as 240 perguntas uma a uma com um modelo de qualidade (não use modelos
rápidos/baratos tipo Haiku — a qualidade cai visivelmente).

## Os quatro catálogos

O mesmo processo se aplica a quatro catálogos independentes. Trabalhe um catálogo de cada vez (não
misture perfis de catálogos diferentes no mesmo lote).

| Catálogo | Metadados (fonte) | Perfis salvos (destino) | Campos usados no prompt |
|---|---|---|---|
| `personality` | `backend/src/main/resources/data/personalities.json` | `backend/src/main/resources/data/personality-profiles.json` (chave `personalityId`) | `id`, `name`, `role`, `lifespan`, `description` |
| `ideology` | `backend/src/main/resources/data/ideologies.json` | `backend/src/main/resources/data/ideology-profiles.json` (chave `ideologyId`) | `id`, `name`, `category`, `description` |
| `country` | `backend/src/main/resources/data/countries.json` | `backend/src/main/resources/data/countries-profiles.json` (chave `countryId`) | `id`, `name`, `category`, `description` (ver nota sobre `historical`/`period` abaixo) |
| `party` | `backend/src/main/resources/data/parties.json` | `backend/src/main/resources/data/parties-profiles.json` (chave `partyId`) | `id`, `name`, `category`, país associado (só contexto), `historical`/`period`, `description` (ver nota sobre `party` abaixo) |

Nota sobre `country`: perfis com `"historical": true` representam um país em um período específico
(ex.: "Alemanha Nazista — Terceiro Reich", `period` preenchido). Inclua isso na descrição passada ao
subagente para que ele responda como aquele período específico, não o país atual.

Nota sobre `party` (partidos, movimentos, casas dinásticas, organizações armadas e internacionais):
cada perfil tem um `countryId` obrigatório (país atual ou histórico do catálogo) e, quando
`historical` é `true`, um `period`. O subagente responde **como o próprio partido/grupo/organização,
pela prática real e pelas ideias e valores programáticos**, nunca pelo país como um todo. A mesma
organização em eras diferentes é um perfil por era (`partido-republicano-eua` e
`partido-republicano-eua-new-deal`). Ver `NEW_PROFILE.md`, seção "Catálogo `party`".

As 240 perguntas (`questions-template.txt`) e a fórmula de cálculo do vetor são **as mesmas para os
quatro catálogos** — só mudam os metadados de entrada e o arquivo de saída.

## Arquivos desta pasta

| Arquivo/pasta | O que é |
|---|---|
| `README.md` | Este arquivo — leia primeiro. |
| `NEW_PROFILE.md` | Guia completo passo a passo para criação de novos perfis nos quatro catálogos. |
| `IDEOLOGY_CATEGORY_REVIEW.md` | Metodologia e critérios para revisão de categoria e consistência teórica de ideologias. |
| `STATE.json` | **Fonte única de verdade** do progresso, um bloco por catálogo (`personality`, `ideology`, `country`, `party`), cada um com `pending` e `done`. |
| `questions-template.txt` | As 240 perguntas (12 eixos × 20), prontas para colar em qualquer prompt novo, de qualquer catálogo. Não editar sem necessidade. |
| `profile_vector.py` | Cálculo único do vetor (240 perguntas + perguntas de arquétipo, igual ao `ScoringService.java`) e gerador do bloco de perguntas de arquétipo do prompt (`--prompt-block`). Usado pelo merge e pelo `validate.py`. |
| `validate.py` | Validador rigoroso pré-merge (formato JSON, limites de neutros, integridade de campos, duplicatas e consistência de religiões). |
| `compatibility.py` | Calculador de compatibilidade vetorial e proximidade entre perfis usando a mesma métrica do backend. |
| `compass_check.py` | Análise de dispersão e alinhamento dimensional dos perfis. |
| `category_coverage.py` | Verificação de cobertura e equilíbrio de categorias no catálogo. |
| `prompts/<catalog>/<id>.txt` | Prompt já montado para um perfil específico, pronto para mandar a um subagente. Fora de processamento, deve conter só **um arquivo de exemplo** por catálogo (ver passo 7), para uma IA nova entender o formato sem contexto prévio. |
| `subagent-out/<catalog>/<id>.json` | Saída de um subagente já rodado, aguardando merge/validação. **Temporário**: depois do merge bem-sucedido, o arquivo é apagado daqui (mas uma cópia permanece em `answers/`, ver abaixo) — exceto um exemplo mantido de propósito, ver passo 7. |
| `answers/<catalog>/<id>.json` | **Arquivo permanente** com as 240 respostas (12 eixos × 20, com `personaBrief` de cada eixo) de todo perfil já mesclado. Nunca é apagado — é o arquivo que o usuário usa para auditar/conferir respostas pergunta a pergunta a qualquer momento, mesmo muito depois do merge. |
| `reports/` | **Relatórios e análises**: subpasta para dumps de auditoria, comparações históricas (ex.: `BUSSOLA_VS_CATEGORIA.md`, `ideology-compatibility-audit.json`), cobertura e revisões individuais em `reports/category-reviews/`. |

Arquivo vivo do resto do repo que todos os catálogos compartilham:
- `backend/src/main/resources/data/questions-pool.json` — as 240 perguntas com `id`, `axisId`, `text`, `agreePole` (LEFT/RIGHT), `weight`. É a fonte da fórmula de cálculo do vetor (seção abaixo).

## Resumo rápido dos 12 eixos

Use este bloco como trava anti-confusão antes de auditar qualquer perfil. A referência completa está em
`backend/src/main/resources/data/axes-explained.md`; abaixo fica só o resumo operacional de 1 linha por eixo.

- `estrutura` — Federal × Unitário: mede descentralização territorial/institucional vs. comando nacional uniforme. **Não mede democracia vs. autocracia.** Um perfil pode ser autocrático e ainda assim descentralizador/secessionista/federal.
- `representacao` — Democracia × Autocracia: mede confiança em eleições, participação, oposição, conselhos, anarquia/organização voluntária vs. liderança forte, tecnocracia, monarquia ou regimes autoritários. **Não mede centralização territorial.**
- `poder` — Segurança × Liberdade: mede ordem, vigilância, punição e controle estatal vs. privacidade, autonomia civil e liberdades individuais.
- `imigracao` — Assimilação × Multicultura: mede preferência por assimilação cultural/identidade nacional vs. pluralismo cultural e abertura migratória.
- `diplomacia` — Militarista × Pacifista: mede valorização de forças armadas, armamento e uso do poder militar vs. negociação, pacifismo e contenção bélica.
- `intervencao` — Não intervencionista × Nacionalista: mede recusa de projeção externa e prudência geopolítica vs. afirmação agressiva de soberania e interesses nacionais.
- `economia` — Público × Privado: mede propriedade pública/coletiva e serviços estatais vs. propriedade privada, privatização e protagonismo empresarial.
- `controle` — Planejamento × Livre mercado: mede coordenação econômica planejada/regulada vs. mercado, competição e baixa interferência econômica.
- `comercio` — Protecionismo × Globalismo: mede defesa da indústria/soberania produtiva nacional vs. livre comércio e integração econômica internacional.
- `religiao` — Irreligioso × Religioso: mede secularismo/laicidade e crítica ao poder religioso vs. religião forte na vida privada e/ou no Estado.
- `moral` — Progressista × Tradicionalista: mede progressismo cultural/direitos civis vs. tradição, costumes, família e conservadorismo moral.
- `tecnologia` — Tecnologia × Biologia: mede entusiasmo por tecnologia, IA, industrialização e transhumanismo vs. cautela biológica, preservacionista, rural ou naturalista.

## O processo, passo a passo

Escolha um catálogo (`personality`, `ideology`, `country` ou `party`) e repita este ciclo até
`STATE.json.<catalog>.pending` ficar vazio.

### 1. Escolher o próximo lote de 15

Pegue os 15 primeiros IDs de `STATE.json.<catalog>.pending`.

**Antes de gerar o prompt de qualquer perfil de pessoa viva e politicamente ativa** (sobretudo
candidato ou titular de cargo em mandato/campanha corrente), confirme que a `description` em
`personalities.json`/`ideologies.json` ainda reflete a posição mais recente da pessoa — posições de
gente viva mudam, e duas sessões de IA independentes já produziram vetores materialmente diferentes
para o mesmo perfil por pesquisarem em profundidades diferentes. Siga a checklist de "Pesquisa
aprofundada obrigatória para personalidades vivas/contemporâneas" em `profile-audit/NEW_PROFILE.md`
(Passo 0) antes de prosseguir; se a description estiver desatualizada, atualize-a primeiro (mesmo
arquivo, Passo 1) e só então gere o prompt de auditoria abaixo. A description reescrita tem de caber
no tamanho padrão do catálogo (**~30 palavras / ~220 caracteres, teto 45 palavras / 280 caracteres**
— tabela medida em `NEW_PROFILE.md`); acrescentar fato novo exige cortar outro, nunca esticar o texto.

### 2. Gerar o prompt de cada perfil do lote (se ainda não existir em `prompts/<catalog>/`)

Para cada ID do lote:
1. Busque os metadados no arquivo de metadados do catálogo (tabela acima).
2. Monte o prompt concatenando:
   - O cabeçalho de instruções (metodologia, formato de saída — modelo abaixo).
   - O conteúdo de `questions-template.txt`.
3. Salve em `prompts/<catalog>/<id>.txt`.

**Template do cabeçalho** — adapte `{tipo de perfil}` conforme o catálogo (`"figura histórica/pública"`
para personality, `"ideologia política"` para ideology, `"país/nação"` para country,
`"partido/organização política"` para party) e os campos
disponíveis (`role`+`lifespan` só existem em personality; use `category` para ideology/country/party;
em party inclua também o país associado e `historical`/`period`):

```
Você está auditando, pergunta a pergunta e de forma totalmente independente, o perfil "{name}" (catálogo: {tipo de perfil}) nos 12 eixos políticos do projeto 12axes. Avalie ESTE perfil sozinho — você não tem (e não deve imaginar) as respostas dadas a nenhum outro perfil.

Dados curados deste perfil (não invente informação além disto; se precisar de contexto histórico adicional, baseie-se apenas em fatos amplamente documentados e verificáveis sobre esta entidade específica):
id: {id}
name: {name}
{role: {role} / category: {category}}
{lifespan: {lifespan}}  ← só personality
{period: {period}}  ← só country quando historical=true
description: {description}

METODOLOGIA (obrigatória):
- Para CADA um dos 12 eixos: primeiro escreva um persona brief de 1-2 frases conectando especificamente a description acima ao tema daquele eixo (não repita a description inteira - extraia so a parte relevante aquele eixo).
- Depois responda as 20 perguntas do eixo, uma a uma, com um destes codigos: DT (discordo totalmente), D (discordo), N (neutro/indiferente), C (concordo), CT (concordo totalmente).
- Simule genuinamente como o proprio perfil / seus porta-vozes reais responderiam CADA pergunta individualmente. NAO escolha um valor-alvo para o eixo e trabalhe de tras para frente. Aceite o que resultar, mesmo que surpreendente.
- Cada pergunta e independente. As perguntas ja vem em ordem embaralhada. Responda pelo id da pergunta.
- Atenção de interpretação: `estrutura` mede descentralização/federalismo/secessão vs. unitarismo/centralização; `representacao` mede democracia/participação vs. autocracia/liderança forte. **Nunca use autocracia como atalho para marcar `estrutura` como unitário, nem descentralização como atalho para marcar `representacao` como democrática.**
- Nuance importante do eixo "controle": as perguntas citam "o governo/Estado/Banco Central" como agente economico. Se este perfil for anti-estatista mas quiser coordenacao economica coletiva/planejada (ex.: anarquistas, comunistas libertarios), julgue pelo ESPIRITO de coordenacao coletiva vs. mercado, nao pela agencia estatal literal. Ja no eixo "representacao", a ausencia de Estado formal (anarquia) conta do lado democratico/anti-autocratico, nao autocratico.
- Só para o catálogo país/nação, responda como o REGIME: cada pergunta deve ser respondida como o governo/regime em exercício (ou, num país histórico, o regime daquele período) a responderia, pela sua prática institucional real e não pelo que a população, a oposição ou a Constituição afirmam. Em `representacao`, eleição formal, parlamento e Constituição democráticos não contam quando há fraude, oposição excluída ou perseguida, imprensa controlada, Judiciário submisso, partido/dinastia/Exército que não perde o poder ou ausência de eleições: um regime assim discorda de alternância de poder, de limite de mandatos e dos direitos da oposição, e concorda com líder forte e com estabilidade antes de eleição, ainda que a sociedade pense o contrário. Em democracias reais (alternância efetiva, imprensa e Judiciário independentes) o regime responde democraticamente. Nos demais eixos, julgue também pela política efetiva do Estado.

SAIDA (obrigatoria): use a ferramenta Write para gravar UM arquivo JSON estrito (sem markdown, sem comentarios) exatamente neste caminho:
<caminho absoluto para profile-audit/subagent-out/{catalog}/{id}.json>

Formato exato do JSON (as chaves de "answers" devem ser os ids das perguntas; cada eixo com exatamente 20 respostas; todos os 12 eixos presentes; mais o bloco "archetype" com o número escolhido em cada pergunta de arquétipo do fim deste prompt):
{
  "estrutura": { "personaBrief": "...", "answers": { "estrutura_01": "C", "estrutura_07": "DT", ... } },
  "representacao": { "personaBrief": "...", "answers": { ... } },
  ... (todos os 12 eixos: estrutura, representacao, poder, imigracao, diplomacia, intervencao, economia, controle, comercio, religiao, moral, tecnologia),
  "archetype": { "sociedade": "7", "poder": "12", "economia": "3", "mundo": "21", "tecnologia": "9" }
}

Depois de gravar o arquivo, responda apenas com "OK {catalog}:{id}" e um resumo de 1 linha. Não cole o JSON inteiro na resposta.
```

Depois cole o conteúdo de `questions-template.txt` (que já começa com `=== PERGUNTAS POR EIXO ===`)
e, no fim, o bloco das **perguntas de arquétipo**, gerado a partir de `archetype-questions-v2.json`:

```powershell
python profile-audit/profile_vector.py --prompt-block
```

Gere sempre por esse comando (nunca copie o bloco de um prompt antigo): assim o prompt acompanha
qualquer mudança nas perguntas de arquétipo. Ver a seção "Perguntas de arquétipo" abaixo.

### 3. Disparar os 15 subagentes SIMULTANEAMENTE

**Regra crítica:** os 15 subagentes do lote devem ser disparados na mesma mensagem/turno (15 chamadas
de ferramenta de agente em paralelo), nunca um de cada vez esperando o anterior terminar. Use um modelo
de qualidade (ex.: Sonnet), não um modelo rápido/barato — perfis feitos com modelo fraco saem ruins
e precisam ser refeitos.

Cada subagente recebe o prompt de `prompts/<catalog>/<id>.txt` e deve gravar sua saída em
`subagent-out/<catalog>/<id>.json`.

### 4. Validar as 15 saídas

**Rode o validador em cada saída antes de mesclar:**

```powershell
python profile-audit/validate.py <catalog> <id>
```

Ele checa três níveis e sai com erro se algum bloqueante falhar:

| Nível | O que verifica |
|---|---|
| `[FORMA]` | 12 eixos, 20 respostas por eixo, ids corretos, códigos `DT/D/N/C/CT`, `personaBrief` preenchido, bloco `archetype` com uma alternativa válida por pergunta de arquétipo |
| `[NEUTROS]` | taxa de `N` — bloqueia acima de 18% no total ou 30% em qualquer eixo |
| `[CONTEÚDO]` | direção dos eixos contra perfis-âncora, proximidade excessiva de outro perfil (duplicata) e coerência com o perfil declarado |

**Validação de forma não basta.** Saídas formalmente impecáveis já foram mescladas com erros graves — ver "Modos de falha conhecidos" no fim deste arquivo. Leia os avisos do validador, não só o código de saída.

Se algum arquivo faltar, estiver malformado ou for reprovado, relance só aquele subagente antes de prosseguir, dizendo no prompt **qual** checagem falhou e **quais eixos** estavam errados.

### 5. Calcular o vetor de cada perfil e mesclar (automático, sem esperar confirmação)

O perfil é calculado **como um usuário do quiz**: as 240 perguntas mais as perguntas de arquétipo
(mesma conta do `ScoringService.java`). A implementação única fica em `profile-audit/profile_vector.py`
— use-a, não reescreva a fórmula:
1. Mapeie cada resposta para um score: `DT=0, D=0.25, N=0.5, C=0.75, CT=1`.
2. Busque a pergunta em `backend/src/main/resources/data/questions-pool.json` pelo `id` e leia o campo `agreePole`.
3. Se `agreePole == "LEFT"`, o valor da pergunta no eixo é o score direto. Se `agreePole == "RIGHT"`, o valor é `1 - score`.
4. Cada alternativa de arquétipo escolhida (bloco `archetype`) entra como **uma resposta a mais** em
   cada eixo que ela toca, com valor `effects[eixo] / 100` (ex.: Economia D soma um valor em
   `economia`, `controle` e `comercio`).
5. O valor final do eixo (0–100) é a **média de todos esses valores × 100** (as 20 perguntas do eixo
   mais as alternativas de arquétipo que tocam o eixo), arredondada a 1 casa decimal.

Script de referência (Python, execute a partir da raiz do repo — troque `CATALOG` e os nomes de
arquivo/chave conforme a tabela da seção "Os quatro catálogos"):

```python
import json, sys
sys.path.insert(0, 'profile-audit')
from profile_vector import compute_vector, normalize_archetype, AXIS_ORDER  # 240 perguntas + arquétipo

CATALOG = "personality"  # ou "ideology" / "country" / "party"
KEY_FIELD = {"personality": "personalityId", "ideology": "ideologyId", "country": "countryId", "party": "partyId"}[CATALOG]
PROFILES_FILE = {
    "personality": "backend/src/main/resources/data/personality-profiles.json",
    "ideology": "backend/src/main/resources/data/ideology-profiles.json",
    "country": "backend/src/main/resources/data/countries-profiles.json",
    "party": "backend/src/main/resources/data/parties-profiles.json",
}[CATALOG]

ids_neste_lote = [...]  # os 15 ids do lote

profiles = json.load(open(PROFILES_FILE, encoding='utf-8'))
by_id = {p[KEY_FIELD]: p for p in profiles}

for pid in ids_neste_lote:
    path = f'profile-audit/subagent-out/{CATALOG}/{pid}.json'
    d = json.load(open(path, encoding='utf-8'))
    # Os números do prompt viram ids das alternativas: é o que vai para answers/ no passo 7.
    normalize_archetype(d)
    json.dump(d, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    vector = compute_vector(d)
    by_id[pid]['vector'] = {axis: vector[axis] for axis in AXIS_ORDER}

with open(PROFILES_FILE, 'w', encoding='utf-8') as f:
    json.dump(profiles, f, ensure_ascii=False, indent=2)
    f.write('\n')
```

Depois de escrever o arquivo de perfis:

### 6. Atualizar `STATE.json`

Para cada ID do lote mesclado com sucesso, dentro do bloco `STATE.json.<catalog>`:
- Remova o ID de `pending`.
- Adicione o ID em `done`.
- Atualize `STATE.json.lastUpdated` (UTC, formato `YYYY-MM-DDTHH:MM:SSZ`).

### 7. Arquivar as respostas e limpar os arquivos temporários do lote

Para cada perfil mesclado com sucesso, NESTA ORDEM:
1. Copie (não mova) `subagent-out/<catalog>/<id>.json` para `answers/<catalog>/<id>.json`. Este
   arquivo é **permanente** — é o que o usuário usa para auditar as 240 respostas de qualquer perfil
   a qualquer momento, mesmo muito tempo depois do merge. **Nunca apague nada dentro de `answers/`.**
2. Apague `prompts/<catalog>/<id>.txt` e `subagent-out/<catalog>/<id>.json` de cada perfil do lote,
   **exceto o primeiro ID do lote**: mantenha o par `prompts/<catalog>/<id>.txt` +
   `subagent-out/<catalog>/<id>.json` desse primeiro perfil como exemplo de referência. Isso serve
   para que uma IA nova, numa sessão futura sem contexto nenhum, possa abrir esses dois arquivos e
   entender exatamente o formato esperado de prompt e de saída sem precisar reconstruir do zero.
   Se `prompts/<catalog>/` e `subagent-out/<catalog>/` já tiverem um exemplo de um lote anterior,
   não é necessário manter mais um — um exemplo por catálogo já basta (pode sobrescrever pelo mais
   recente, ou simplesmente deixar o mais antigo, não é crítico qual).

**Nota histórica:** este processo funcionou originalmente em lotes de 5; a partir de 2026-07-16 os
lotes passaram a ser de 15 por solicitação do usuário (mesmo processo, só o tamanho do lote mudou).
Também a partir de 2026-07-16, as respostas passaram a ser arquivadas permanentemente em `answers/`
em vez de simplesmente apagadas após o merge — o usuário quer poder auditar cada resposta depois.

### 8. Perguntar antes do próximo lote

Depois de mesclar, atualizar o `STATE.json` e limpar os arquivos, informe ao usuário que o lote foi
concluído (quantos pending restam naquele catálogo) e **pergunte se deve continuar para o próximo
lote**. Só dispare o próximo lote de 15 após confirmação explícita — não encadeie lotes sozinho.

> **O quiz do usuário mudou:** desde 2026-12 o usuário responde **árvores de arquétipo** (`archetype-trees.json`, 9 temas de
> até 3 níveis, resposta final com peso 2). Os perfis continuam respondendo o banco de 24 alternativas descrito abaixo, que
> agora vive em `archetype-questions-v2.json` (cópia exata do banco anterior à troca), para o catálogo inteiro ser medido do
> mesmo jeito e os vetores auditados serem recalculados iguais. Não há reauditoria por causa da troca.

## Perguntas de arquétipo

Além das 240 perguntas, o quiz do usuário tem **perguntas de arquétipo** de múltipla escolha
(`backend/src/main/resources/data/archetype-questions-v2.json`: sociedade, poder, economia, mundo,
tecnologia). Cada pergunta tem um banco de 24 alternativas, 3 por espectro (as 8 categorias de
`ideologies.json`, no campo `spectrum`). Cada alternativa tem `effects` por eixo, na mesma escala do
vetor (0–100, 100 = polo esquerdo de `axes.json`), e entra no resultado do usuário como uma resposta a
mais em cada eixo que toca. O usuário só vê 3 a 5 alternativas por pergunta, as dos espectros das 10
ideologias mais compatíveis com ele (`ArchetypeOptionsService`); o perfil escolhe no banco inteiro.

Para o perfil ser comparável ao usuário, **a auditoria responde as duas partes, como um usuário
faria**:
- O prompt termina com o bloco gerado por `python profile-audit/profile_vector.py --prompt-block`
  (passo 2). O subagente escolhe **uma** alternativa por pergunta, pelo sentido do texto, como um
  adepto/porta-voz real marcaria, e grava o **número** da alternativa no bloco `archetype` da saída.
  As alternativas aparecem numeradas e embaralhadas de forma fixa, sem o id (o id diz o espectro e
  induziria a resposta). Antes de arquivar, `normalize_archetype` troca os números pelos ids.
- `validate.py` reprova a saída sem o bloco `archetype` ou com alternativa inválida (passo 4).
- O vetor mesclado soma as 20 respostas de cada eixo e as alternativas de arquétipo que tocam o
  eixo, com a mesma conta do `ScoringService.java` (passo 5, via `profile_vector.py`).
- O bloco `archetype` fica arquivado em `answers/` junto com as 240 respostas (passo 7).
- No resumo final ao usuário, liste as escolhas de arquétipo de cada perfil pelo texto da alternativa
  (ex.: `Poder: Federação de comunas autogeridas`).

Perfis auditados antes desta regra não têm o bloco `archetype` em `answers/`; o validador só avisa
nesses arquivos antigos, e o vetor deles passa a incluir o arquétipo quando forem reauditados.
Se as perguntas de arquétipo mudarem, os vetores já mesclados continuam com as alternativas da
época da auditoria até a próxima reauditoria. O banco antigo (letras A–F) está preservado em
`archetype-questions-v1.json`, só para leitura: `compute_vector` o usa quando o bloco arquivado tem
as letras antigas, então recalcular um perfil antigo dá o mesmo vetor. Não há reauditoria em massa
por causa da troca de banco.

## Regras que não podem ser quebradas

- **Nunca** despache os 15 subagentes de um lote um de cada vez — sempre simultâneo, mesma mensagem.
- **Nunca** use um modelo fraco/rápido para gerar as respostas — a qualidade cai visivelmente.
- **Nunca** aproxime as respostas de um perfil às de outro perfil parecido — cada perfil é avaliado
  isoladamente, é essa independência que resolve o problema histórico de duplicação de sequências.
- **Nunca** misture perfis de catálogos diferentes (personality/ideology/country/party) no mesmo lote.
- **Sempre** faça o merge + atualização do `STATE.json` + limpeza automaticamente ao fim de cada
  lote validado — não é preciso perguntar para isso, só para iniciar o **próximo** lote.
- `STATE.json` é a única fonte de verdade de progresso. Não recrie arquivos `.personality-todo.json`
  ou similares, nem consulte os arquivos em `_legacy/` para saber o que falta.
- **Nunca** apague nem sobrescreva arquivos dentro de `answers/<catalog>/` — é o histórico permanente
  de respostas que o usuário usa para auditoria. Só `prompts/` e `subagent-out/` são temporários.
- **Nunca** mescle uma saída sem rodar `validate.py` e ler os avisos.

## Direção real dos eixos (medida nos dados)

`backend/src/main/resources/data/axes-explained.md` descreve **`religiao` e `imigracao` invertidos**
em relação à implementação. Use esta tabela, que foi conferida contra perfis reais do catálogo:

| Eixo | 0 | 100 | Âncoras |
|---|---|---|---|
| `estrutura` | centralizado/unitário | descentralizado/federal | Stálin 0 · Rothbard 96 |
| `representacao` | autocracia | democracia | Kim Jong-un 3 · Mujica 86 |
| `poder` | liberdade civil | ordem/vigilância | Rothbard 1 · Stálin 99 |
| `imigracao` | multicultural/aberto | assimilacionista/fechado | Trudeau 23 · Hitler 100 |
| `diplomacia` | pacifista | militarista | Dalai Lama 9 · Hitler 100 |
| `intervencao` | nacionalista assertivo | não intervencionista | Hitler 10 · Dalai Lama 85 |
| `economia` | privado/mercado | público/coletivo | Rothbard 6 · Stálin 94 |
| `controle` | livre mercado | planejamento | Rothbard 5 · Stálin 100 |
| `comercio` | livre comércio/globalista | protecionista | Friedman 10 · Hitler 96 |
| `religiao` | religioso | irreligioso/secular | Khomeini 0 · Stálin 98 |
| `moral` | tradicionalista | progressista | Franco 3 · Foucault 91 |
| `tecnologia` | biologia/naturalista | tecnófilo | Kaczynski 5 · Kurzweil 86 |

Antes de aceitar um valor extremo, pergunte: **quem mais está nessa faixa?** Se o perfil ficou ao lado
de alguém incompatível, o vetor está errado — foi assim que se descobriu Nietzsche marcado como
multiculturalista, na faixa de Obama e Trudeau.

## Modos de falha conhecidos

Todos estes passaram na validação de forma e teriam sido mesclados sem a checagem de conteúdo.

### 1. Excesso de neutros
Cada `N` vale exatamente 0.50 — o ponto morto. Um eixo majoritariamente `N` não mede a posição do
perfil, apenas colapsa para ~50 e parece um centrismo moderado que ninguém defendeu.

> Richard Spencer saiu com 36% de N (economia 75%, controle 60%). Perfis comparáveis do mesmo nicho
> ficam em 12–17% (Dugin 12%, Evola 17%). Refeito: 9,6%.

No prompt do subagente, diga explicitamente que `N` é só para indiferença **genuína** — nunca para
"não falou disso" ou "é anacrônico" — e peça que ele **conte os N antes de gravar**.

### 2. Duplicata de perfil existente
Um perfil novo que sai ~97% idêntico a outro não acrescenta nada ao catálogo.

> "Sindicalismo Revolucionário" saiu 90% igual a `anarcossindicalismo` e `sindicalismo`, ambos já
> existentes — e só 63% compatível com Sorel, que dá nome à corrente.
>
> "Aristocratismo" saiu 96,8% igual a `integralismo-brasileiro`. O erro estava nos próprios briefs,
> que falavam em "identidade **nacional**" e "indústria **nacional**": aristocracia clássica é
> pré-nacional e pré-industrial.

Antes de criar, liste as ideologias vizinhas e diga ao subagente **o que diferencia** a nova delas.

ao final das revisões ou auditorias, se mesmo assim o perfil continuar como uma duplicata de perfis próximos, pergunte ao usuário se deseja continuar mesmo assim.

### 3. Falso oposto — o mais sutil
Quando um perfil rejeita um polo, o modelo assume que ele endossa o polo oposto. Mas muitos perfis
rejeitam **os dois**. O sintoma é o brief admitir a tensão enquanto as respostas colapsam para um lado.

> Nietzsche saiu com `economia` 20 e `controle` 22.5 — faixa de Rothbard e Friedman. O brief dizia
> textualmente "**não por amor ao mercado como valor positivo**", mas todas as respostas caíram do lado
> do mercado. Ele ataca o socialismo *e* o "espírito de loja" burguês. Corrigido: 33.8 e 38.8.
>
> Socialismo Lassalliano saiu com `poder` 66.2 (faixa de Bismarck e Lenin) porque confundiu estatismo
> **econômico** com autoritarismo **policial**. Lassalle foi agitador perseguido pelo Estado prussiano.
> Corrigido: 26.2, ao lado de Bernstein (34) e Keynes (31).

Quando o perfil for heterodoxo, diga no prompt **quais dois polos ele rejeita** e que o resultado
esperado é intermediário — deixando claro que é calibração, não alvo a atingir por construção.

### 4. Normalização de figuras heterodoxas
O modelo puxa perfis atípicos para a caixa ideológica mais familiar. Sorel virou anarquista de
esquerda; Nietzsche virou pacifista antinacionalista. São justamente os perfis que ficam órfãos de
ideologia — órfãos porque não cabem nas categorias usuais. Nomeie as heterodoxias no prompt.

### 5. País respondido pelo ideal da sociedade, não pelo regime
As perguntas de `representacao` são normativas ("eleições livres devem ser mantidas..."). Sem a regra de país
(responda como o **regime**, pela prática institucional), o subagente responde pelo que a população ou a oposição
defende e países autoritários ou híbridos saem em 55–90 de Democracia.

> RD Congo, Quênia, Palestina, Nigéria e Tunísia saíram entre 48 e 87 em `representacao`, mesmo com contexto factual
> no prompt. Regimes que se assumem autocráticos (Omã, Brunei, Kuwait) saíram bem. A correção é a instrução do template
> ("responda como o REGIME") e, para regimes contestados, um parágrafo de fato público de contexto — nunca um alvo numérico.

### 6. Códigos inválidos
Um subagente já gravou `A`, `B` e `E` em vez de `DT/D/N/C/CT`, confundindo com letras de alternativa.
O validador pega isso, mas vale reforçar no prompt que `C` significa "concordo", não "alternativa C".
