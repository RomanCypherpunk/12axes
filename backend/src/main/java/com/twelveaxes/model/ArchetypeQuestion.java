package com.twelveaxes.model;

import java.util.List;
import java.util.Map;

/**
 * Tema do arquétipo, uma árvore de até 3 níveis exibida ao fim do quiz ({@code data/archetype-trees.json}). Cada
 * alternativa leva a uma pergunta seguinte ({@code next}) ou, na última, pontua em um ou mais eixos: {@code effects}
 * guarda o leftPercent (0–100) que ela soma a cada eixo (com peso fixo, ver ScoringService). Só as alternativas
 * finais têm efeitos; as intermediárias só levam adiante. Os textos trazem todos os idiomas no mesmo arquivo.
 */
public record ArchetypeQuestion(
        String id,
        Map<String, String> label,
        Map<String, String> text,
        Map<String, String> help,
        List<GlossaryTerm> glossary,
        List<Option> options
) {
    /** Termo da pergunta principal que ganha definição no texto: {@code match} é o trecho exato em cada idioma. */
    public record GlossaryTerm(Map<String, String> match, Map<String, String> term, Map<String, String> definition) {}

    /** Alternativa: ou tem {@code next} (há mais uma pergunta) ou tem {@code effects} (é a resposta final). */
    public record Option(String id, Map<String, String> text, Map<String, Double> effects, Next next) {
        public boolean isLeaf() {
            return next == null;
        }
    }

    /** Pergunta seguinte, aninhada na alternativa que levou a ela. */
    public record Next(Map<String, String> text, List<Option> options) {}

    /** Versão enviada ao frontend: só os textos do idioma pedido, sem os efeitos. */
    public record View(String id, String label, String text, String help, List<QuestionTerm> terms, List<OptionView> options) {}

    public record OptionView(String id, String text, NextView next) {}

    public record NextView(String text, List<OptionView> options) {}

    public View view(String lang) {
        String localizedText = localized(text, lang);
        return new View(id, localized(label, lang), localizedText, help == null ? null : localized(help, lang),
                terms(localizedText, lang), options.stream().map(option -> view(option, lang)).toList());
    }

    // Posição de cada termo no texto já traduzido; termo cujo trecho não aparece no texto fica de fora.
    private List<QuestionTerm> terms(String localizedText, String lang) {
        if (glossary == null) {
            return List.of();
        }
        List<QuestionTerm> found = new java.util.ArrayList<>();
        for (GlossaryTerm entry : glossary) {
            String match = localized(entry.match(), lang);
            int start = match == null ? -1 : localizedText.indexOf(match);
            if (start >= 0) {
                found.add(new QuestionTerm(start, start + match.length(), localized(entry.term(), lang), localized(entry.definition(), lang)));
            }
        }
        return found;
    }

    private static OptionView view(Option option, String lang) {
        NextView next = option.next() == null ? null : new NextView(
                localized(option.next().text(), lang),
                option.next().options().stream().map(child -> view(child, lang)).toList());
        return new OptionView(option.id(), localized(option.text(), lang), next);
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
