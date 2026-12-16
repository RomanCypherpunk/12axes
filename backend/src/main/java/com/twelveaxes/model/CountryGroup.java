package com.twelveaxes.model;

import java.util.List;

/**
 * Uma aba da secao de paises: {@code current} (paises atuais), {@code historical} ou {@code region} (regioes atuais), com o mais
 * compativel do grupo e os mais proximos por dimensao dentro do mesmo grupo, sem repetir.
 */
public record CountryGroup(String group, CountryMatch top, List<CountryDimensionMatch> dimensions) {
}
