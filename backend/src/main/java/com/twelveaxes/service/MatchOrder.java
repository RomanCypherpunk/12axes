package com.twelveaxes.service;

import java.util.Comparator;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.ToDoubleFunction;

// Ordem de qualquer ranking de perfis (ideologia, personalidade, pais, partido): quem aparece com a mesma porcentagem
// inteira na tela empata. O desempate e, nesta ordem: perfil que tem a religiao escolhida pelo usuario, area de atuacao
// (so personalidades), nota exata e nome. Sem religiao escolhida, ninguem "tem a religiao" e o desempate cai direto nos
// criterios seguintes.
final class MatchOrder {
    private MatchOrder() {
    }

    /** Ranking sem area de atuacao (ideologia, pais, partido). */
    static <T> Comparator<T> by(ToDoubleFunction<T> score, Predicate<T> sharesReligion, Function<T, String> name) {
        return build(score, sharesReligion, null, name);
    }

    /** Ranking com area de atuacao (personalidade): depois da religiao, a categoria desempata. */
    static <T> Comparator<T> by(
            ToDoubleFunction<T> score, Predicate<T> sharesReligion, Function<T, String> category, Function<T, String> name) {
        return build(score, sharesReligion, category, name);
    }

    private static <T> Comparator<T> build(
            ToDoubleFunction<T> score, Predicate<T> sharesReligion, Function<T, String> category, Function<T, String> name) {
        Comparator<T> order = Comparator.comparingLong((T item) -> shownPercent(score.applyAsDouble(item))).reversed();
        order = order.thenComparing(item -> sharesReligion.test(item) ? 0 : 1);
        if (category != null) {
            order = order.thenComparingInt(item -> PersonalityOrder.priority(category.apply(item)));
        }
        return order
                .thenComparing(Comparator.comparingDouble(score).reversed())
                .thenComparing(name);
    }

    // O mesmo numero que a tela mostra: nota com uma casa, depois arredondada.
    static long shownPercent(double score) {
        return Math.round(Math.round(score * 10.0) / 10.0);
    }
}
