package com.twelveaxes.service;

import static org.assertj.core.api.Assertions.assertThat;

import com.twelveaxes.model.ArchetypeQuestion;
import java.util.Collections;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;

class ArchetypeOptionSelectorTest {

    private static List<String> repeat(String spectrum, int times) {
        return Collections.nCopies(times, spectrum);
    }

    private static List<String> concat(List<String>... parts) {
        return java.util.Arrays.stream(parts).flatMap(List::stream).toList();
    }

    @Test
    void oneSpectrumGetsItsThreeOptions() {
        assertThat(ArchetypeOptionSelector.allocate(repeat("Esquerda", 10))).containsExactly(Map.entry("Esquerda", 3));
    }

    @Test
    void slotsFollowTheShareOfEachSpectrum() {
        var top = concat(repeat("Terceira Posição", 5), repeat("Extrema Direita", 3), repeat("Esquerda Radical", 2));
        assertThat(ArchetypeOptionSelector.allocate(top)).containsExactly(
                Map.entry("Terceira Posição", 2), Map.entry("Extrema Direita", 2), Map.entry("Esquerda Radical", 1));
    }

    @Test
    void tieGoesToTheSpectrumThatAppearsFirstInTheRanking() {
        var top = List.of("A", "B", "C", "A", "C", "B", "A", "B", "C", "A");
        // A 4, B 3, C 3: a quinta vaga empata entre B e C e vai para B, que aparece antes no ranking.
        assertThat(ArchetypeOptionSelector.allocate(top)).containsExactly(Map.entry("A", 2), Map.entry("B", 2), Map.entry("C", 1));
    }

    @Test
    void manySpectraStillGiveFiveSlotsWithinTheCap() {
        var top = List.of("A", "A", "A", "B", "C", "D", "E", "F", "G", "H");
        Map<String, Integer> slots = ArchetypeOptionSelector.allocate(top);
        assertThat(slots.values().stream().mapToInt(Integer::intValue).sum()).isEqualTo(5);
        assertThat(slots.values()).allMatch(n -> n <= 3);
        // Empate em 1: quem ainda não tem vaga vence, então o espectro mais forte fica com 1 e entram mais 4.
        assertThat(slots).containsExactly(Map.entry("A", 1), Map.entry("B", 1), Map.entry("C", 1), Map.entry("D", 1), Map.entry("E", 1));
    }

    @Test
    void capReturnsTheSpareSlotToTheNextSpectrum() {
        var top = concat(repeat("A", 9), repeat("B", 1));
        assertThat(ArchetypeOptionSelector.allocate(top)).containsExactly(Map.entry("A", 3), Map.entry("B", 2));
    }

    private static ArchetypeQuestion.Option option(String id, String spectrum, double value) {
        return new ArchetypeQuestion.Option(id, spectrum, Map.of("pt", id), Map.of("tecnologia", value));
    }

    @Test
    void pickTakesTheClosestOptionsAndKeepsTheSlotOrder() {
        var question = new ArchetypeQuestion("tecnologia", Map.of(), Map.of(), List.of(
                option("a1", "A", 10), option("a2", "A", 50), option("a3", "A", 90),
                option("b1", "B", 20), option("b2", "B", 60), option("b3", "B", 80)));
        Map<String, Integer> slots = new LinkedHashMap<>();
        slots.put("B", 1);
        slots.put("A", 2);
        var picked = ArchetypeOptionSelector.pick(question, slots, Map.of("tecnologia", 55.0));
        assertThat(picked).extracting(ArchetypeQuestion.Option::id).containsExactly("b2", "a2", "a3");
    }

    @Test
    void pickBreaksTiesByFileOrder() {
        var question = new ArchetypeQuestion("tecnologia", Map.of(), Map.of(), List.of(
                option("a1", "A", 40), option("a2", "A", 60), option("a3", "A", 90)));
        var picked = ArchetypeOptionSelector.pick(question, Map.of("A", 1), Map.of("tecnologia", 50.0));
        assertThat(picked).extracting(ArchetypeQuestion.Option::id).containsExactly("a1");
    }
}
