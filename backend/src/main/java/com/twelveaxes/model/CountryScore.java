package com.twelveaxes.model;

/** Compatibilidade com um pais atual, para o mapa dos resultados. */
public record CountryScore(String countryId, String name, String category, String flagPath, double compatibility) {
}
