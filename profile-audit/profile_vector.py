"""Calculo do vetor de 12 eixos de um perfil auditado — fonte unica usada pelo
README (merge), NEW_PROFILE.md e validate.py.

O perfil responde como um usuario: as 240 perguntas (20 por eixo) MAIS as
as 9 arvores de arquetipo do quiz (backend/.../archetype-trees.json): uma folha por tema, peso 2.
(Perfis auditados antes da troca tem o banco antigo, archetype-questions-v2.json, e continuam sendo lidos por ele.)
O calculo espelha ScoringService.java:
  - cada resposta vira um valor 0..1 do lado do polo esquerdo
    (DT=0, D=0.25, N=0.5, C=0.75, CT=1; invertido quando agreePole == RIGHT);
  - cada folha de arvore escolhida entra como resposta a mais, com peso 2, em cada eixo que ela toca
    (valor = effects[eixo] / 100); no banco antigo cada alternativa pesava 1;
  - o eixo e a media de tudo isso x 100, arredondada a 1 casa.

Uso na linha de comando:
    python profile-audit/profile_vector.py --prompt-block
        imprime o bloco das 9 arvores de arquetipo para colar no fim do prompt
    python profile-audit/profile_vector.py --prompt-block-v2
        (so leitura/teste) o bloco do banco antigo de 24 alternativas
    python profile-audit/profile_vector.py <arquivo-de-saida.json>
        imprime o vetor calculado dessa saida
"""
import hashlib
import json
import os
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(BASE, "..", "backend", "src", "main", "resources", "data")

AXIS_ORDER = ['estrutura', 'representacao', 'poder', 'imigracao', 'diplomacia', 'intervencao',
              'economia', 'controle', 'comercio', 'religiao', 'moral', 'tecnologia']
SCORE = {'DT': 0, 'D': 0.25, 'N': 0.5, 'C': 0.75, 'CT': 1}
ARCHETYPE_KEY = "archetype"


def _load(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)


def question_map():
    return {q['id']: q for q in _load('questions-pool.json')}


def archetype_questions():
    """Banco dos perfis: 3 alternativas por espectro em cada tema (ids como "poder-anarquismo-1"). O quiz do usuario
    passou a usar arvores (archetype-trees.json, peso 2), mas os perfis seguem respondendo este banco, copiado do
    archetype-questions.json de antes da troca, para que os vetores ja auditados sejam recalculados iguais."""
    return _load('archetype-questions-v2.json')


def legacy_archetype_questions():
    """Banco antigo (letras A-F), so para ler as respostas arquivadas antes da troca."""
    return _load('archetype-questions-v1.json')


TREE_ONLY_THEMES = {'comercio', 'estrutura', 'representacao', 'controle-social', 'nacao', 'geopolitica'}
TREE_WEIGHT = 2.0  # igual a ScoringService.ARCHETYPE_WEIGHT


def tree_questions():
    """Arvores do quiz do usuario (archetype-trees.json) como perguntas de multipla escolha: cada tema vira uma pergunta cujas
    alternativas sao as folhas, com o caminho completo no texto ("Economia > Capitalismo > Sem Estado, tudo privado").
    So a folha pontua, com peso 2 (mesma conta do ScoringService); os niveis do meio apenas levam adiante."""
    themes = []
    for theme in _load('archetype-trees.json'):
        leaves = []

        def walk(option, path):
            here = path + [option['text']['pt']]
            nxt = option.get('next')
            if nxt:
                for child in nxt['options']:
                    walk(child, here)
            else:
                leaves.append({'id': option['id'], 'text': {'pt': ' > '.join(here)}, 'effects': option['effects']})

        for option in theme['options']:
            walk(option, [])
        themes.append({'id': theme['id'], 'text': theme['text'], 'options': leaves, 'archetypeWeight': TREE_WEIGHT})
    return themes


def is_tree_choices(choices):
    """O bloco 'archetype' e das arvores quando tem algum tema que so existe nelas (o banco antigo nao tem)."""
    return isinstance(choices, dict) and bool(TREE_ONLY_THEMES & set(choices))


def display_order(question):
    """Ordem das alternativas no prompt: embaralhada de forma fixa, para os grupos de 3 do mesmo espectro nao aparecerem
    juntos e induzirem a resposta. O numero mostrado no prompt e a posicao nesta lista."""
    return sorted(question['options'], key=lambda o: hashlib.md5(o['id'].encode('utf-8')).hexdigest())


def _option_for(question, value):
    """Alternativa escolhida: aceita o id ou o numero (1-24) mostrado no prompt."""
    if value is None:
        return None
    text = str(value).strip()
    if text.isdigit():
        options = display_order(question)
        index = int(text) - 1
        return options[index] if 0 <= index < len(options) else None
    return next((o for o in question['options'] if o['id'] == text), None)


def _bank_for(choices):
    """O banco antigo vale quando as escolhas usam as letras dele; o resto usa o banco atual."""
    if not choices or is_tree_choices(choices):
        return tree_questions()
    legacy = legacy_archetype_questions()
    if choices and all(_option_for(q, choices.get(q['id'])) is not None for q in legacy if q['id'] in choices)             and all(str(v).strip().isalpha() and len(str(v).strip()) == 1 for v in choices.values()):
        return legacy
    return archetype_questions()


def archetype_problems(data):
    """Lista de problemas no bloco 'archetype' da saida (vazia se estiver ok)."""
    choices = data.get(ARCHETYPE_KEY)
    questions = _bank_for(choices if isinstance(choices, dict) else {})
    if not isinstance(choices, dict):
        return [f"bloco '{ARCHETYPE_KEY}' ausente — responda as {len(questions)} perguntas de arquetipo"]
    problems = []
    for q in questions:
        opt = choices.get(q['id'])
        if opt is None:
            problems.append(f"pergunta de arquetipo '{q['id']}' sem resposta")
        elif _option_for(q, opt) is None:
            problems.append(f"'{q['id']}': alternativa '{opt}' invalida (use o numero de 1 a {len(q['options'])})")
    unknown = set(choices) - {q['id'] for q in questions}
    if unknown:
        problems.append(f"perguntas de arquetipo desconhecidas: {sorted(unknown)}")
    return problems


def normalize_archetype(data):
    """Troca os numeros do prompt pelos ids das alternativas (o que se arquiva em answers/)."""
    choices = data.get(ARCHETYPE_KEY)
    if not isinstance(choices, dict):
        return data
    questions = {q['id']: q for q in _bank_for(choices)}
    for qid, value in list(choices.items()):
        opt = _option_for(questions[qid], value) if qid in questions else None
        if opt is not None:
            choices[qid] = opt['id']
    return data


def compute_vector(data, qmap=None):
    """Vetor 0-100 por eixo: 20 respostas por eixo + alternativas de arquetipo."""
    qmap = qmap or question_map()
    totals = {ax: [0.0, 0.0] for ax in AXIS_ORDER}  # soma, peso
    for ax in AXIS_ORDER:
        for qid, ans in data[ax]['answers'].items():
            q = qmap.get(qid)
            if q is None:  # pergunta trocada no pool: a resposta antiga nao conta
                continue
            s = SCORE[ans]
            totals[ax][0] += (s if q['agreePole'] == 'LEFT' else 1 - s) * q.get('weight', 1)
            totals[ax][1] += q.get('weight', 1)
    choices = data.get(ARCHETYPE_KEY) or {}
    for q in _bank_for(choices):
        opt = _option_for(q, choices.get(q['id']))
        if opt is None:
            continue
        weight = q.get('archetypeWeight', 1.0)
        for ax, left_percent in opt['effects'].items():
            totals[ax][0] += left_percent / 100.0 * weight
            totals[ax][1] += weight
    return {ax: round(totals[ax][0] / totals[ax][1] * 100, 1) for ax in AXIS_ORDER}


def tree_prompt_block():
    """Bloco das 9 arvores do quiz do usuario: cada tema lista as respostas finais possiveis (caminho completo), numeradas
    e embaralhadas sem o id. O perfil escolhe UMA por tema, como faria ao percorrer a arvore ate o fim."""
    lines = [
        "",
        "=== PERGUNTAS DE ARQUETIPO (arvores do quiz) ===",
        "Alem das 240 perguntas acima, o quiz termina com 9 temas em arvore. Cada tema abaixo lista as respostas",
        "finais possiveis, escritas como o caminho percorrido (ex.: \"Capitalismo > Sem Estado\"). Escolha UMA resposta",
        "final por tema, a que um adepto/porta-voz real deste perfil marcaria ao percorrer a arvore. Escolha pelo",
        "sentido do texto; nao existe alternativa 'neutra' nem opcao de pular. Grave o NUMERO da resposta (ex.: \"7\")",
        "no bloco \"archetype\" do JSON, com uma chave por tema (o id entre colchetes).",
    ]
    for q in tree_questions():
        lines.append("")
        lines.append(f"[id={q['id']}] {q['text']['pt']}")
        for number, o in enumerate(display_order(q), 1):
            lines.append(f"  {number}) {o['text']['pt']}")
    return "\n".join(lines) + "\n"


def legacy_prompt_block():
    """Bloco de texto com as perguntas de arquetipo, para o fim do prompt do subagente.

    As alternativas vao numeradas, sem o id: o id diz o espectro de cada uma e induziria a resposta.
    """
    lines = [
        "",
        "=== PERGUNTAS DE ARQUETIPO (multipla escolha) ===",
        "Alem das 240 perguntas acima, responda estas perguntas de multipla escolha como o proprio",
        "perfil responderia no quiz: escolha UMA alternativa por pergunta, a que um adepto/porta-voz",
        "real marcaria. Escolha pelo sentido do texto; nao existe alternativa 'neutra' nem opcao de",
        "pular. Grave o NUMERO da alternativa (ex.: \"7\") no bloco \"archetype\" do JSON.",
    ]
    for q in archetype_questions():
        lines.append("")
        lines.append(f"[id={q['id']}] {q['text']['pt']}")
        for number, o in enumerate(display_order(q), 1):
            lines.append(f"  {number}) {o['text']['pt']}")
    return "\n".join(lines) + "\n"


if __name__ == "__main__":
    if len(sys.argv) == 2 and sys.argv[1] in ("--prompt-block", "--prompt-block-trees"):
        sys.stdout.reconfigure(encoding="utf-8")
        print(tree_prompt_block())
    elif len(sys.argv) == 2 and sys.argv[1] == "--prompt-block-v2":
        sys.stdout.reconfigure(encoding="utf-8")
        print(legacy_prompt_block())
    elif len(sys.argv) == 2:
        with open(sys.argv[1], encoding="utf-8") as f:
            data = json.load(f)
        for p in archetype_problems(data):
            print("AVISO:", p)
        normalize_archetype(data)
        print(json.dumps(compute_vector(data), ensure_ascii=False))
    else:
        print(__doc__)
        sys.exit(1)
