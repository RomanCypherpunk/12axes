package com.twelveaxes.model;

import java.util.List;
import java.util.Map;

/**
 * Alternativas do relatorio completo para a troca dos perfis "por dimensao": os mais compativeis de cada dimensao (political,
 * social, economic). Nos paises, a primeira chave e a aba da secao (current, historical ou region).
 */
public record ProfileOptions(
        Map<String, List<PersonalityMatch>> personalities,
        Map<String, Map<String, List<CountryMatch>>> countries,
        Map<String, List<PartyMatch>> parties
) {
}
