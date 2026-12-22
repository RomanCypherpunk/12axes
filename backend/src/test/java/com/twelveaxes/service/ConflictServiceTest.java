package com.twelveaxes.service;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.AxisResult;
import java.io.IOException;
import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;

class ConflictServiceTest {
    @Test
    void keyAxesWeighThreeTimesMore() {
        var axes = ConflictService.weightedAxes(Set.of("representacao", "economia", "moral"), List.of("representacao"));

        assertEquals(3, Collections.frequency(axes, "representacao"));
        assertEquals(1, Collections.frequency(axes, "economia"));
        assertEquals(1, Collections.frequency(axes, "moral"));
    }

    @Test
    void sidesWithCountriesUseAverageOrBestMatch() throws IOException {
        var mapper = new ObjectMapper();
        var quizData = new QuizDataService(mapper);
        quizData.loadData();
        var scorer = new ProfileMatchScorer();
        var service = new ConflictService(scorer, mapper, quizData);
        var axes = scorer.neutralVector().keySet().stream().sorted().toList();
        var user = scorer.neutralVector();
        var weighted = ConflictService.weightedAxes(Set.copyOf(axes), List.of("representacao", "poder", "comercio"));
        double expected = Stream.of("russia", "china", "ira", "coreia-do-norte", "venezuela", "cuba", "bielorrussia", "egito-atual", "palestina")
                .mapToDouble(id -> scorer.compatibility(user, quizData.getCountryProfiles().get(id).vector(), weighted))
                .average()
                .orElseThrow();

        var results = service.resolve(axes.stream()
                .map(id -> new AxisResult(id, null, null, null, 50.0, 50.0, null, null))
                .toList());
        var world = results.stream().filter(result -> result.id().equals("ordem-mundial")).findFirst().orElseThrow();

        assertEquals(expected, world.left().compatibility(), 0.05);

        var secondWar = results.stream().filter(result -> result.id().equals("segunda-guerra")).findFirst().orElseThrow();
        var warAxes = ConflictService.weightedAxes(Set.copyOf(axes), List.of("imigracao", "diplomacia", "intervencao", "comercio"));
        double bestAlly = Stream.of("uniao-sovietica-urss", "reino-unido-de-churchill", "eua-new-deal")
                .mapToDouble(id -> scorer.compatibility(user, quizData.getCountryProfiles().get(id).vector(), warAxes))
                .max()
                .orElseThrow();

        assertEquals(bestAlly, secondWar.left().compatibility(), 0.05);
    }
}
