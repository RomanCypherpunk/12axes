package com.twelveaxes.model;

/**
 * Compatibilidade do usuario com um espectro politico (categoria de ideologia): a media entre a compatibilidade com o
 * perfil mediano do espectro, com o perfil mediano das tres ideologias dele mais compativeis e com a mais compativel.
 */
public record SpectrumScore(String category, double compatibility, String ideologyId, String ideologyName) {
}
