package com.twelveaxes.model;

import java.util.List;
import java.util.Map;

/**
 * Pergunta de arquétipo exibida ao fim do quiz. Cada alternativa pontua em
 * mais de um eixo: {@code effects} guarda o leftPercent (0–100) que ela soma a
 * cada eixo, com o mesmo peso de uma pergunta comum. Textos em PT e EN no
 * mesmo arquivo ({@code data/archetype-questions.json}).
 */
public record ArchetypeQuestion(
        String id,
        Map<String, String> label,
        Map<String, String> text,
        List<Option> options
) {
    /**
     * Alternativa do banco. {@code spectrum} é a categoria de ideologia (mesmos valores de ideologies.json) a que ela
     * pertence: o quiz mostra a cada usuário só as alternativas dos espectros das ideologias mais compatíveis com ele.
     */
    public record Option(String id, String spectrum, Map<String, String> text, Map<String, Double> effects) {}

    /** Versão enviada ao frontend: só os textos do idioma pedido, sem os efeitos. */
    public record View(String id, String label, String text, List<OptionView> options) {}

    public record OptionView(String id, String text) {}

    public View view(String lang) {
        return view(lang, options);
    }

    /** Versão enviada ao frontend com só as alternativas escolhidas para o usuário. */
    public View view(String lang, List<Option> shown) {
        return new View(
                id,
                localized(label, lang),
                localized(text, lang),
                shown.stream().map(option -> new OptionView(option.id(), localized(option.text(), lang))).toList()
        );
    }

    private static String localized(Map<String, String> values, String lang) {
        String value = values.get(lang);
        if (value != null) {
            return value;
        }
        // Idioma sem tradução usa o inglês; o inglês sem tradução usa o português.
        return "pt".equals(lang) ? values.get("pt") : values.getOrDefault("en", values.get("pt"));
    }
}
