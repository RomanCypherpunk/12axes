package com.twelveaxes.model;

/**
 * Inclinacao do usuario a um espectro politico (categoria de ideologia): a media da compatibilidade com as
 * ideologias mais proximas dele nessa categoria.
 *
 * @param category categoria no idioma pedido
 * @param compatibility media de 0 a 100
 * @param ideologyId ideologia mais compativel da categoria
 * @param ideologyName nome dela
 */
public record SpectrumScore(String category, double compatibility, String ideologyId, String ideologyName) {
}
