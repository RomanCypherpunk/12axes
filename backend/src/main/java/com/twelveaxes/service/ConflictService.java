package com.twelveaxes.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.ConflictResult;
import com.twelveaxes.model.ConflictSide;
import com.twelveaxes.model.CountryProfile;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.DoubleStream;
import java.util.stream.Stream;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

/**
 * Conflitos geopoliticos: cada lado tem um perfil de 12 eixos auditado (data/conflicts.json), comparado com o usuario pela mesma
 * conta das ideologias, com os eixos que estavam em disputa em cada conflito (keyAxes) pesando 3 e os demais 1.
 * Esses lados nao fazem parte de nenhum catalogo, entao nao aparecem como pais ou ideologia compativel.
 * Um lado com a lista countries e medido pela media das compatibilidades com esses paises do catalogo, no lugar do perfil auditado.
 * Com bestCountry, em vez da media vale o pais mais compativel de cada lado: serve para aliancas entre paises muito diferentes,
 * como URSS e EUA na Segunda Guerra, em que a media anularia quem combina com um so deles.
 */
@Service
public class ConflictService {
    private static final int KEY_AXIS_WEIGHT = 3;

    private record Side(String id, Map<String, Double> vector, List<String> countries) {
    }

    private record Conflict(String id, List<String> keyAxes, boolean bestCountry, Side left, Side right) {
    }

    private final ProfileMatchScorer scorer;
    private final List<Conflict> conflicts;
    private final Map<String, CountryProfile> countryProfiles;

    public ConflictService(ProfileMatchScorer scorer, ObjectMapper objectMapper, QuizDataService quizData) {
        this.scorer = scorer;
        this.countryProfiles = quizData.getCountryProfiles();
        try (InputStream input = new ClassPathResource("data/conflicts.json").getInputStream()) {
            this.conflicts = objectMapper.readValue(input, new TypeReference<List<Conflict>>() {});
        } catch (IOException exception) {
            throw new UncheckedIOException("Nao foi possivel ler data/conflicts.json", exception);
        }
        validateCountries();
    }

    public List<ConflictResult> resolve(List<AxisResult> axes) {
        Map<String, Double> user = scorer.userVectorFor(axes);
        return conflicts.stream()
                .map(conflict -> {
                    List<String> axisIds = weightedAxes(conflict.left().vector().keySet(), conflict.keyAxes());
                    return new ConflictResult(
                            conflict.id(),
                            side(user, conflict.left(), axisIds, conflict.bestCountry()),
                            side(user, conflict.right(), axisIds, conflict.bestCountry()));
                })
                .toList();
    }

    // A conta do scorer e uma media sobre a lista de eixos: repetir um eixo e dar mais peso a ele.
    static List<String> weightedAxes(Set<String> axes, List<String> keyAxes) {
        return axes.stream()
                .sorted()
                .flatMap(axis -> Collections.nCopies(keyAxes.contains(axis) ? KEY_AXIS_WEIGHT : 1, axis).stream())
                .toList();
    }

    private ConflictSide side(Map<String, Double> user, Side side, List<String> axisIds, boolean bestCountry) {
        if (side.countries() == null) {
            return new ConflictSide(side.id(), scorer.compatibility(user, side.vector(), axisIds));
        }
        DoubleStream scores = side.countries().stream()
                .mapToDouble(id -> scorer.compatibility(user, countryProfiles.get(id).vector(), axisIds));
        double score = (bestCountry ? scores.max() : scores.average()).orElseThrow();
        return new ConflictSide(side.id(), Math.round(score * 10.0) / 10.0);
    }

    // Um id errado em conflicts.json derruba a subida, em vez de virar erro no resultado de alguem.
    private void validateCountries() {
        List<String> unknown = conflicts.stream()
                .flatMap(conflict -> Stream.of(conflict.left(), conflict.right()))
                .filter(side -> side.countries() != null)
                .flatMap(side -> side.countries().stream())
                .filter(id -> !countryProfiles.containsKey(id))
                .toList();
        if (!unknown.isEmpty()) {
            throw new IllegalStateException("conflicts.json aponta para paises inexistentes: " + unknown);
        }
    }
}
