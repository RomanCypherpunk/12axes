package com.twelveaxes.model;

/**
 * Compatibilidade com um pais atual, para o mapa dos resultados. {@code inTop} = a religiao escolhida permite que ele
 * apareca entre os mais compativeis; sem permissao ele continua pintado no mapa. {@code region} = subregiao de um pais
 * (Texas, Catalunha...): nao tem contorno no mapa e so entra no top; {@code parentId} e o pais dela, quando esta no catalogo.
 */
public record CountryScore(String countryId, String name, String category, String flagPath, double compatibility, boolean inTop,
        boolean region, String parentId) {
}
