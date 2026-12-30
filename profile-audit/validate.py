"""Valida uma saida de auditoria (subagent-out ou answers) ANTES do merge.

Uso:
    python profile-audit/validate.py <catalog> <id> [caminho-do-json]

Exemplos:
    python profile-audit/validate.py personality nietzsche
    python profile-audit/validate.py ideology socialismo-lassalliano
    python profile-audit/validate.py personality nietzsche profile-audit/subagent-out/personality/nietzsche.json

Roda TRES niveis de checagem, nesta ordem:

  [FORMA]     12 eixos, 20 respostas por eixo, ids corretos, codigos DT/D/N/C/CT,
              personaBrief nao vazio e o bloco "archetype" com uma alternativa valida
              por pergunta de arquetipo.
  [NEUTROS]   taxa de "N" no total e por eixo. Cada "N" vale exatamente 0.50 (o
              ponto morto), entao um eixo cheio de N nao mede a posicao do perfil -
              apenas colapsa artificialmente para ~50.
  [CONTEUDO]  direcao dos eixos conferida contra perfis-ancora reais, vizinhos mais
              proximos no catalogo (duplicata) e coerencia com o perfil declarado
              (personalityId da ideologia, ou ideologias que citam a personalidade).

Sai com codigo 1 se qualquer checagem BLOQUEANTE falhar. Avisos nao bloqueiam.

Por que este script existe: auditorias formalmente impecaveis ja foram mescladas
com erros graves de conteudo. Ver "Modos de falha conhecidos" em README.md.
"""
import json
import os
import sys
import collections
import importlib.util

BASE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(BASE, "..", "backend", "src", "main", "resources", "data")

_spec = importlib.util.spec_from_file_location("compat", os.path.join(BASE, "compatibility.py"))
compat = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(compat)

_spec_pv = importlib.util.spec_from_file_location("profile_vector", os.path.join(BASE, "profile_vector.py"))
profile_vector = importlib.util.module_from_spec(_spec_pv)
_spec_pv.loader.exec_module(profile_vector)

AXES = compat.AXIS_IDS
VALID = {"DT", "D", "N", "C", "CT"}
SCORE = {"DT": 0, "D": 0.25, "N": 0.5, "C": 0.75, "CT": 1}

# Limites de neutros. Um "N" vale 0.50 e puxa o eixo para o ponto morto.
MAX_N_TOTAL = 0.18       # bloqueia acima disso
MAX_N_AXIS = 0.30        # bloqueia acima disso
WARN_N_AXIS = 0.25       # avisa a partir daqui

# Quao perto uma ideologia pode ficar de outra antes de ser considerada duplicata.
DUP_WARN = 93.0
DUP_BLOCK = 97.0
# Quao longe o perfil pode ficar da personalidade/ideologia que ele declara representar.
MISMATCH_WARN = 92.0

# Direcao REAL de cada eixo, medida nos dados (nao no axes-explained.md, que tem
# `religiao` e `imigracao` invertidos em relacao a implementacao).
# Formato: eixo -> (rotulo do polo 0, rotulo do polo 100, ancora_baixa, ancora_alta)
AXIS_POLES = {
    "estrutura":     ("centralizado/unitario", "descentralizado/federal", "stalin", "rothbard"),
    "representacao": ("autocracia", "democracia", "kim-jong-un", "jose-mujica"),
    "poder":         ("liberdade civil", "ordem/vigilancia", "rothbard", "stalin"),
    "imigracao":     ("multicultural/aberto", "assimilacionista/fechado", "justin-trudeau", "hitler"),
    "diplomacia":    ("pacifista", "militarista", "dalai-lama", "hitler"),
    "intervencao":   ("nacionalista assertivo", "nao-intervencionista", "hitler", "dalai-lama"),
    "economia":      ("privado/mercado", "publico/coletivo", "rothbard", "stalin"),
    "controle":      ("livre mercado", "planejamento", "rothbard", "stalin"),
    "comercio":      ("livre comercio/globalista", "protecionista", "milton-friedman", "hitler"),
    "religiao":      ("religioso", "irreligioso/secular", "khomeini", "stalin"),
    "moral":         ("tradicionalista", "progressista", "francisco-franco", "foucault"),
    "tecnologia":    ("biologia/naturalista", "tecnofilo", "ted-kaczynski", "ray-kurzweil"),
}

# Categorias validas do catalogo personality. Agrupam a pessoa na secao "por
# area de atuacao" da pagina de resultados; o campo `role` continua em texto
# livre e apenas descreve. Espelha PersonalityCategoryTest.java.
PERSONALITY_CATEGORIES = {
    "politico", "religioso", "economista", "filosofo",
    "teorico", "empresario", "intelectual", "ativista",
}

# Valores de "religions" nos metadados. Espelha ReligionFilter.java.
RELIGIONS = {"catholic", "protestant", "orthodox", "sunni", "shia", "judaism", "buddhism", "hinduism", "other", "only"}
SELECTABLE_RELIGIONS = {"catholic", "protestant", "orthodox", "sunni", "shia", "judaism", "buddhism", "hinduism"}
RELIGIOUS_THRESHOLD = 35.0

# Valores de "regions" (quiz por regiao). Espelha ReligionFilter.ALLOWED_REGIONS.
REGIONS = {"latam", "europe", "asia", "global"}

CATALOGS = {
    "personality": ("personality-profiles.json", "personalityId", "personalities.json"),
    "ideology": ("ideology-profiles.json", "ideologyId", "ideologies.json"),
    "country": ("countries-profiles.json", "countryId", "countries.json"),
    "party": ("parties-profiles.json", "partyId", "parties.json"),
}

# Espelho de Party.CATEGORIES (backend/.../model/Party.java).
PARTY_CATEGORIES = {"Partido", "Movimento", "Casa dinástica", "Organização armada", "Organização internacional"}


def load(name):
    with open(os.path.join(DATA, name), encoding="utf-8") as f:
        return json.load(f)


def vectors(catalog):
    pf, key, _ = CATALOGS[catalog]
    return {p[key]: p["vector"] for p in load(pf)}


def names(catalog):
    _, _, meta = CATALOGS[catalog]
    return {p["id"]: p["name"] for p in load(meta)}


def compute_vector(data, qmap):
    # 240 perguntas + perguntas de arquetipo, igual ao ScoringService (ver profile_vector.py).
    return profile_vector.compute_vector(data, qmap)


def main():
    if len(sys.argv) < 3:
        print(__doc__)
        sys.exit(1)
    catalog, pid = sys.argv[1], sys.argv[2]
    if catalog not in CATALOGS:
        print(f"catalog invalido: {catalog}")
        sys.exit(1)

    if len(sys.argv) > 3:
        path = sys.argv[3]
    else:
        path = os.path.join(BASE, "subagent-out", catalog, f"{pid}.json")
        if not os.path.exists(path):
            path = os.path.join(BASE, "answers", catalog, f"{pid}.json")
    if not os.path.exists(path):
        print(f"arquivo nao encontrado: {path}")
        sys.exit(1)

    with open(path, encoding="utf-8") as f:
        data = json.load(f)

    qp = load("questions-pool.json")
    qmap = {q["id"]: q for q in qp}
    pool = collections.defaultdict(set)
    for q in qp:
        pool[q["axisId"]].add(q["id"])

    errors, warnings = [], []
    print(f"validando {catalog}:{pid}\n  {path}\n")

    # ---------- [CATEGORIA] ----------
    # So personalidades tem category; o backend rejeita valor fora da lista.
    if catalog == "personality":
        meta = {m["id"]: m for m in load(CATALOGS[catalog][2])}
        entry = meta.get(pid)
        if entry is None:
            errors.append(f"[CATEGORIA] {pid} nao existe em personalities.json")
        else:
            category = entry.get("category")
            if not category:
                errors.append(
                    f"[CATEGORIA] {pid} sem campo 'category' — escolha um de: "
                    + ", ".join(sorted(PERSONALITY_CATEGORIES))
                )
            elif category not in PERSONALITY_CATEGORIES:
                errors.append(
                    f"[CATEGORIA] {pid} usa category invalida '{category}' — validas: "
                    + ", ".join(sorted(PERSONALITY_CATEGORIES))
                )

    # ---------- [PAIS] ----------
    # Personalidade aponta um pais (onde e mais relevante); pais historico ou regiao aponta o pais atual.
    if catalog in ("personality", "country"):
        entry = {m["id"]: m for m in load(CATALOGS[catalog][2])}.get(pid) or {}
        countries = {c["id"]: c for c in load("countries.json")}
        if (catalog == "personality" and pid not in ("george-weah", "satoshi-nakamoto")
                and entry.get("countryId") not in countries):
            errors.append(f"[PAIS] {pid}: falta countryId de um pais do catalogo (ver CountryLinksTest)")
        if catalog == "country" and (entry.get("historical") or entry.get("region")):
            current = countries.get(entry.get("currentCountryId"))
            if not current or current.get("historical") or current.get("region"):
                errors.append(f"[PAIS] {pid}: falta currentCountryId apontando para um pais atual")

    if catalog == "ideology":
        entry = {m["id"]: m for m in load(CATALOGS[catalog][2])}.get(pid) or {}
        if "countryId" in entry and entry["countryId"] not in {c["id"] for c in load("countries.json")}:
            errors.append(f"[PAIS] {pid}: countryId '{entry['countryId']}' nao existe (o campo e opcional)")

    # ---------- [PARTIDO] ----------
    # Partido/organizacao: categoria valida, pais existente e logo quadrado 1:1 no disco.
    if catalog == "party":
        entry = {m["id"]: m for m in load(CATALOGS[catalog][2])}.get(pid)
        if entry is None:
            errors.append(f"[PARTIDO] {pid} nao existe em parties.json")
        else:
            category = entry.get("category")
            if category not in PARTY_CATEGORIES:
                errors.append(
                    f"[PARTIDO] {pid} usa category invalida '{category}' — validas: "
                    + ", ".join(sorted(PARTY_CATEGORIES))
                )
            country_ids = {c["id"] for c in load("countries.json")}
            if entry.get("countryId") not in country_ids:
                errors.append(f"[PARTIDO] {pid}: countryId '{entry.get('countryId')}' nao existe em countries.json")
            if entry.get("historical") and not (entry.get("period") or "").strip():
                errors.append(f"[PARTIDO] {pid}: historical=true exige 'period'")
            logo = entry.get("logoPath") or ""
            logo_file = os.path.join(BASE, "..", "frontend", "public", logo.lstrip("/"))
            if not logo or not os.path.exists(logo_file):
                errors.append(f"[PARTIDO] {pid}: logo '{logo}' nao existe em frontend/public")
            else:
                try:
                    import struct
                    with open(logo_file, "rb") as lf:
                        head = lf.read(24)
                    if head[:8] == b"\x89PNG\r\n\x1a\n":
                        w, h = struct.unpack(">II", head[16:24])
                        if w != h:
                            errors.append(f"[PARTIDO] {pid}: logo {w}x{h} nao e quadrado 1:1")
                except OSError:
                    pass

    # ---------- [TAMANHO DA DESCRICAO] ----------
    # Media/mediana medida nos tres catalogos: ~30 palavras / ~220 caracteres.
    # Descricoes muito longas destoam do catalogo e crescem a cada atualizacao.
    meta_file = CATALOGS[catalog][2]
    entrada = {m["id"]: m for m in load(meta_file)}.get(pid)
    if entrada and entrada.get("description"):
        desc = entrada["description"]
        palavras = len(desc.split())
        if palavras > 45 or len(desc) > 280:
            warnings.append(
                f"[DESCRICAO] {pid}: {len(desc)} caracteres / {palavras} palavras "
                f"(padrao ~220/~30, teto 280/45) — corte o secundario"
            )

    # ---------- [FRASE] ----------
    # So ideologias tem phrase. E o texto do card "Uma frase que te descreve":
    # tem de existir, caber no card e nao contradizer o vetor recem-calculado.
    if catalog == "ideology" and entrada and entrada.get("phrase") is not None:
        frase = entrada["phrase"]
        # New profiles are audited before their vector exists; NEW_PROFILE.md
        # requires writing the phrase only after that vector has been merged.
        if not frase.strip() and pid in vectors("ideology"):
            errors.append(f"[FRASE] {pid} sem 'phrase' — ver NEW_PROFILE.md")
        elif frase.strip():
            palavras = len(frase.split())
            if len(frase) > 170 or palavras > 25:
                warnings.append(
                    f"[FRASE] {pid}: {len(frase)} caracteres / {palavras} palavras "
                    f"(padrao ~135/~18, teto 170/25)"
                )
            if not frase.startswith("Quero"):
                warnings.append(f"[FRASE] {pid}: deveria comecar com 'Quero' (primeira pessoa)")
            if "culturalmente" in frase and "politicamente" in frase and "economicamente" in frase:
                warnings.append(
                    f"[FRASE] {pid}: usa o esqueleto fixo 'culturalmente/politicamente/economicamente'. "
                    f"Reescreva com o que a ideologia realmente defende (ver NEW_PROFILE.md)."
                )

    # ---------- [FORMA] ----------
    for ax in AXES:
        if ax not in data:
            errors.append(f"[FORMA] eixo ausente: {ax}")
            continue
        obj = data[ax]
        ans = obj.get("answers", {})
        if not str(obj.get("personaBrief", "")).strip():
            errors.append(f"[FORMA] {ax}: personaBrief vazio")
        if len(ans) != 20:
            errors.append(f"[FORMA] {ax}: {len(ans)} respostas (esperado 20)")
        missing = pool[ax] - set(ans)
        unknown = set(ans) - pool[ax]
        if missing:
            errors.append(f"[FORMA] {ax}: ids faltando {sorted(missing)}")
        if unknown:
            errors.append(f"[FORMA] {ax}: ids desconhecidos {sorted(unknown)}")
        bad = {k: v for k, v in ans.items() if v not in VALID}
        if bad:
            errors.append(f"[FORMA] {ax}: codigos invalidos {bad} (use so DT/D/N/C/CT)")
    # Perguntas de arquetipo: obrigatorias em saida nova; arquivos antigos de answers/
    # (anteriores a esta regra) nao tem o bloco, entao ali a falta so gera aviso.
    arch_problems = profile_vector.archetype_problems(data)
    legacy = os.path.normpath(path).startswith(os.path.normpath(os.path.join(BASE, "answers")))
    for prob in arch_problems:
        (warnings if legacy else errors).append(f"[FORMA] {prob}")
    if not arch_problems:
        print("[ARQUETIPO] " + " · ".join(f"{k} {v}" for k, v in data[profile_vector.ARCHETYPE_KEY].items()))
    extra = [k for k in data if k not in AXES and k != profile_vector.ARCHETYPE_KEY]
    if extra:
        warnings.append(f"[FORMA] chaves extras ignoradas: {extra}")

    if errors:
        print("FALHOU NA FORMA - corrija antes de seguir:")
        for e in errors:
            print("  " + e)
        sys.exit(1)

    # ---------- [NEUTROS] ----------
    total_n = 0
    for ax in AXES:
        vals = list(data[ax]["answers"].values())
        n = collections.Counter(vals)["N"]
        total_n += n
        frac = n / 20
        if frac > MAX_N_AXIS:
            errors.append(
                f"[NEUTROS] {ax}: {n}/20 = {frac:.0%} de N (limite {MAX_N_AXIS:.0%}). "
                f"Cada N vale 0.50; este eixo esta colapsando para o ponto morto."
            )
        elif frac >= WARN_N_AXIS:
            warnings.append(f"[NEUTROS] {ax}: {n}/20 = {frac:.0%} de N (perto do limite)")
    tfrac = total_n / 240
    print(f"[NEUTROS] total {total_n}/240 = {tfrac:.1%}")
    if tfrac > MAX_N_TOTAL:
        errors.append(f"[NEUTROS] total {tfrac:.1%} acima do limite {MAX_N_TOTAL:.0%}")

    # ---------- [CONTEUDO] ----------
    vec = compute_vector(data, qmap)

    # ---------- [REGIAO] ----------
    # Espelha RegionFilterTest.java: personalidade, partido e pais precisam de ao menos uma regiao;
    # ideologia pode ser [] (aparece em todos os modos).
    if entrada is not None and catalog in ("personality", "party", "ideology", "country"):
        regions = entrada.get("regions")
        if regions is None:
            errors.append(f"[REGIAO] {pid} sem campo 'regions' (ideologia usa [] se servir a todas as regioes)")
        else:
            invalid = [r for r in regions if r not in REGIONS]
            if invalid:
                errors.append(f"[REGIAO] {pid} usa valores invalidos {invalid} — validos: {sorted(REGIONS)}")
            if catalog != "ideology" and not regions:
                errors.append(f"[REGIAO] {pid} precisa de ao menos uma regiao (latam, europe, asia ou global)")
        print(f"[REGIAO] regions={regions}")

    # ---------- [RELIGIAO] ----------
    # Espelha ReligionFilterTest.java. O vetor so torna o campo obrigatorio; o
    # valor vem de pesquisa (ver "O campo religions" em NEW_PROFILE.md).
    if entrada is not None:
        religions = entrada.get("religions")
        if religions is None:
            errors.append(f"[RELIGIAO] {pid} sem campo 'religions' (use [] se nao houver vinculo)")
        else:
            invalid = [r for r in religions if r not in RELIGIONS]
            if invalid:
                errors.append(f"[RELIGIAO] {pid} usa valores invalidos {invalid} — validos: "
                              + ", ".join(sorted(RELIGIONS)))
            if "only" in religions and not (set(religions) & (SELECTABLE_RELIGIONS | {"other"})):
                errors.append(f"[RELIGIAO] {pid} usa 'only' sem uma religiao selecionavel (ou 'other') ao lado "
                              f"({', '.join(sorted(SELECTABLE_RELIGIONS))})")
            if vec["religiao"] <= RELIGIOUS_THRESHOLD and not religions:
                errors.append(
                    f"[RELIGIAO] religiao={vec['religiao']:.1f} (<= {RELIGIOUS_THRESHOLD:.0f}, lado religioso) "
                    f"e 'religions' vazio — pesquise e indique a tradicao que o perfil representa")
        print(f"[RELIGIAO] religiao={vec['religiao']:.1f} · religions={religions}")
    pvec, ivec = vectors("personality"), vectors("ideology")
    pname, iname = names("personality"), names("ideology")

    print("\n[CONTEUDO] vetor e direcao real dos eixos")
    print(f"  {'eixo':15s} {'valor':>6s}  0 <--------> 100")
    for ax in AXES:
        lo, hi, alo, ahi = AXIS_POLES[ax]
        print(f"  {ax:15s} {vec[ax]:6.1f}  {lo} <-> {hi}")

    # ancoras: o vetor esta do mesmo lado de quem deveria?
    print("\n[CONTEUDO] ancoras de referencia (para conferir se o lado faz sentido)")
    for ax in AXES:
        lo, hi, alo, ahi = AXIS_POLES[ax]
        if alo in pvec and ahi in pvec:
            print(f"  {ax:15s} {vec[ax]:6.1f}   | {pname.get(alo,alo)}={pvec[alo][ax]:.0f} .. {pname.get(ahi,ahi)}={pvec[ahi][ax]:.0f}")

    # duplicata dentro do proprio catalogo
    same = vectors(catalog)
    sim = sorted(
        ((compat.compatibility(v, vec), k) for k, v in same.items() if k != pid),
        reverse=True,
    )[:3]
    print(f"\n[CONTEUDO] mais proximos em {catalog} (duplicata?)")
    for s, k in sim:
        flag = ""
        if s >= DUP_BLOCK:
            flag = "  <<< BLOQUEIA"
            errors.append(
                f"[CONTEUDO] {s:.1f}% identico a '{k}' - perfil redundante, "
                f"nao acrescenta nada ao catalogo"
            )
        elif s >= DUP_WARN:
            flag = "  <<< aviso"
            warnings.append(f"[CONTEUDO] {s:.1f}% proximo de '{k}'")
        print(f"  {s:5.1f}%  {k}{flag}")

    # coerencia com o perfil declarado
    if catalog == "ideology":
        meta = {i["id"]: i for i in load("ideologies.json")}
        if pid in meta:
            ref = meta[pid].get("personalityId")
            if ref in pvec:
                s = compat.compatibility(pvec[ref], vec)
                print(f"\n[CONTEUDO] coerencia com personalityId declarado ({ref}): {s:.1f}%")
                if s < MISMATCH_WARN:
                    warnings.append(
                        f"[CONTEUDO] so {s:.1f}% com '{ref}', que esta declarado como a "
                        f"personalidade desta ideologia. Um dos dois vetores esta errado - "
                        f"compare eixo a eixo antes de mesclar."
                    )
                gaps = sorted(((abs(pvec[ref][a] - vec[a]), a) for a in AXES), reverse=True)[:3]
                print("  maiores divergencias: " + ", ".join(
                    f"{a} ({pvec[ref][a]:.0f} vs {vec[a]:.0f})" for _, a in gaps))
    else:
        citing = [i for i in load("ideologies.json") if i.get("personalityId") == pid]
        if citing:
            print(f"\n[CONTEUDO] ideologias que declaram esta personalidade")
            for i in citing:
                if i["id"] in ivec:
                    s = compat.compatibility(ivec[i["id"]], vec)
                    print(f"  {s:5.1f}%  {i['id']}")
                    if s < MISMATCH_WARN:
                        warnings.append(
                            f"[CONTEUDO] so {s:.1f}% com '{i['id']}', ideologia que declara "
                            f"este perfil. Um dos dois vetores esta errado."
                        )

    # ---------- resultado ----------
    print()
    if warnings:
        print("AVISOS (nao bloqueiam, mas confira):")
        for w in warnings:
            print("  " + w)
    if errors:
        print("\nERROS (bloqueiam o merge):")
        for e in errors:
            print("  " + e)
        sys.exit(1)
    print("OK - passou nas tres checagens.")


if __name__ == "__main__":
    main()
