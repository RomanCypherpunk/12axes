package com.twelveaxes.model;

/**
 * Compatibilidade do usuario com um espectro politico (categoria de ideologia): a compatibilidade com o perfil
 * mediano das ideologias e personalidades desse espectro.
 *
 * @param category categoria no idioma pedido
 * @param compatibility de 0 a 100
 * @param ideologyId ideologia mais compativel da categoria
 * @param ideologyName nome dela
 */
public record SpectrumScore(String category, double compatibility, String ideologyId, String ideologyName) {
}
