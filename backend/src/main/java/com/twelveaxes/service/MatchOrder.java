package com.twelveaxes.service;

import java.util.Comparator;
import java.util.function.Function;
import java.util.function.Predicate;
import java.util.function.ToDoubleFunction;

// Ordem de qualquer ranking de perfis (ideologia, personalidade, pais, partido): quem aparece com a mesma porcentagem
// inteira na tela empata. Nas personalidades o desempate e, nesta ordem: perfil que tem a religiao escolhida, area de atuacao
// e perfil da regiao escolhida. Nos demais so a religiao. Depois, a nota exata e o nome. Sem regiao ou religiao escolhida,
// ninguem "e da regiao" nem "tem a religiao" e o desempate cai direto no criterio seguinte.
final class MatchOrder {
    private MatchOrder() {
    }

    /** Ranking sem area de atuacao (ideologia, pais, partido). */
    static <T> Comparator<T> by(ToDoubleFunction<T> score, Predicate<T> sharesReligion, Function<T, String> name) {
        return build(score, sharesReligion, null, null, name);
    }

    /** Ranking de personalidades: desempata pela religiao, depois pela area de atuacao e por ultimo pela regiao. */
    static <T> Comparator<T> by(
            ToDoubleFunction<T> score, Function<T, String> category, Predicate<T> sharesRegion, Predicate<T> sharesReligion,
            Function<T, String> name) {
        return build(score, sharesReligion, category, sharesRegion, name);
    }

    private static <T> Comparator<T> build(
            ToDoubleFunction<T> score, Predicate<T> sharesReligion, Function<T, String> category, Predicate<T> sharesRegion,
            Function<T, String> name) {
        Comparator<T> order = Comparator.comparingLong((T item) -> shownPercent(score.applyAsDouble(item))).reversed();
        order = order.thenComparing(item -> sharesReligion.test(item) ? 0 : 1);
        if (category != null) {
            order = order.thenComparingInt(item -> PersonalityOrder.priority(category.apply(item)));
        }
        if (sharesRegion != null) {
            order = order.thenComparing(item -> sharesRegion.test(item) ? 0 : 1);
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
