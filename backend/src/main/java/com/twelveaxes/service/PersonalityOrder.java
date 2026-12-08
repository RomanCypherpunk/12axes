package com.twelveaxes.service;

import java.util.Comparator;
import java.util.List;
import java.util.function.Function;
import java.util.function.ToDoubleFunction;

// Ordem das personalidades: quem aparece com a mesma porcentagem inteira na tela
// empata, e o desempate e pela categoria; depois a nota exata e o nome.
final class PersonalityOrder {
    private static final List<String> CATEGORY_PRIORITY = List.of(
            "politico", "teorico", "filosofo", "economista", "religioso", "intelectual", "empresario", "ativista");

    private PersonalityOrder() {
    }

    static <T> Comparator<T> by(ToDoubleFunction<T> score, Function<T, String> category, Function<T, String> name) {
        Comparator<T> byShownPercent = Comparator.comparingLong((T item) -> shownPercent(score.applyAsDouble(item)))
                .reversed();
        Comparator<T> byExactScore = Comparator.comparingDouble(score).reversed();
        return byShownPercent
                .thenComparingInt(item -> priority(category.apply(item)))
                .thenComparing(byExactScore)
                .thenComparing(name);
    }

    // O mesmo numero que a tela mostra: nota com uma casa, depois arredondada.
    private static long shownPercent(double score) {
        return Math.round(Math.round(score * 10.0) / 10.0);
    }

    private static int priority(String category) {
        int index = category == null ? -1 : CATEGORY_PRIORITY.indexOf(category);
        return index < 0 ? CATEGORY_PRIORITY.size() : index;
    }
}
