package com.twelveaxes.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.ConflictResult;
import com.twelveaxes.model.ConflictSide;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Service;

/**
 * Conflitos geopoliticos: cada lado tem um perfil de 12 eixos auditado (data/conflicts.json), comparado com o usuario pela mesma
 * conta das ideologias, com os eixos que estavam em disputa em cada conflito (keyAxes) pesando 3 e os demais 1.
 * Esses lados nao fazem parte de nenhum catalogo, entao nao aparecem como pais ou ideologia compativel.
 */
@Service
public class ConflictService {
    private static final int KEY_AXIS_WEIGHT = 3;

    private record Side(String id, Map<String, Double> vector) {
    }

    private record Conflict(String id, List<String> keyAxes, Side left, Side right) {
    }

    private final ProfileMatchScorer scorer;
    private final List<Conflict> conflicts;

    public ConflictService(ProfileMatchScorer scorer, ObjectMapper objectMapper) {
        this.scorer = scorer;
        try (InputStream input = new ClassPathResource("data/conflicts.json").getInputStream()) {
            this.conflicts = objectMapper.readValue(input, new TypeReference<List<Conflict>>() {});
        } catch (IOException exception) {
            throw new UncheckedIOException("Nao foi possivel ler data/conflicts.json", exception);
        }
    }

    public List<ConflictResult> resolve(List<AxisResult> axes) {
        Map<String, Double> user = scorer.userVectorFor(axes);
        return conflicts.stream()
                .map(conflict -> {
                    List<String> axisIds = weightedAxes(conflict.left().vector().keySet(), conflict.keyAxes());
                    return new ConflictResult(conflict.id(), side(user, conflict.left(), axisIds), side(user, conflict.right(), axisIds));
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

    private ConflictSide side(Map<String, Double> user, Side side, List<String> axisIds) {
        return new ConflictSide(side.id(), scorer.compatibility(user, side.vector(), axisIds));
    }
}
