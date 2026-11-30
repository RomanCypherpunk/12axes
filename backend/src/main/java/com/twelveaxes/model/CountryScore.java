package com.twelveaxes.model;

/**
 * Compatibilidade com um pais atual, para o mapa dos resultados. {@code inTop} = a religiao escolhida permite que ele
 * apareca entre os mais compativeis; sem permissao ele continua pintado no mapa.
 */
public record CountryScore(String countryId, String name, String category, String flagPath, double compatibility, boolean inTop) {
}
