package com.twelveaxes.service;

import com.twelveaxes.model.ArchetypeQuestion;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Escolhe quais alternativas de arquétipo o usuário vê. As vagas de cada pergunta são divididas entre os espectros das
 * ideologias mais compatíveis com ele (Sainte-Laguë, até 3 por espectro, que é o que o banco tem) e, dentro de cada
 * espectro, entram as alternativas mais próximas das respostas que ele já deu.
 */
public final class ArchetypeOptionSelector {
    public static final int SLOTS = 5;
    public static final int MAX_PER_SPECTRUM = 3;

    private ArchetypeOptionSelector() {
    }

    /**
     * Vagas por espectro, na ordem em que cada espectro aparece no ranking.
     *
     * @param topSpectra o espectro de cada ideologia do topo, da mais à menos compatível
     */
    public static Map<String, Integer> allocate(List<String> topSpectra) {
        Map<String, Integer> counts = new LinkedHashMap<>();
        topSpectra.forEach(spectrum -> counts.merge(spectrum, 1, Integer::sum));
        List<String> order = new ArrayList<>(counts.keySet());
        Map<String, Integer> slots = new LinkedHashMap<>();
        order.forEach(spectrum -> slots.put(spectrum, 0));
        int total = Math.min(SLOTS, order.size() * MAX_PER_SPECTRUM);
        // Sainte-Laguë: cada vaga vai para o maior quociente votos / (2 × vagas + 1). No empate, vence quem tem menos vagas
        // (mais variedade: 5/3/2 ideologias dá 2/2/1 alternativas) e, depois, quem aparece antes no ranking.
        for (int assigned = 0; assigned < total; assigned++) {
            String next = order.stream()
                    .filter(spectrum -> slots.get(spectrum) < MAX_PER_SPECTRUM)
                    .max(Comparator.comparingDouble((String spectrum) -> counts.get(spectrum) / (2.0 * slots.get(spectrum) + 1))
                            .thenComparingInt(spectrum -> -slots.get(spectrum))
                            .thenComparingInt(spectrum -> -order.indexOf(spectrum)))
                    .orElseThrow();
            slots.merge(next, 1, Integer::sum);
        }
        slots.values().removeIf(count -> count == 0);
        return slots;
    }

    /** As alternativas exibidas: por espectro, na ordem das vagas; dentro dele, as mais próximas do usuário. */
    public static List<ArchetypeQuestion.Option> pick(
            ArchetypeQuestion question, Map<String, Integer> slots, Map<String, Double> userVector) {
        List<ArchetypeQuestion.Option> picked = new ArrayList<>();
        slots.forEach((spectrum, count) -> {
            List<ArchetypeQuestion.Option> candidates = question.options().stream()
                    .filter(option -> spectrum.equals(option.spectrum()))
                    .toList();
            candidates.stream()
                    .sorted(Comparator.comparingDouble((ArchetypeQuestion.Option option) -> distance(option, userVector))
                            .thenComparingInt(candidates::indexOf))
                    .limit(count)
                    .sorted(Comparator.comparingInt(candidates::indexOf))
                    .forEach(picked::add);
        });
        return picked;
    }

    // Distância média, nos eixos que a alternativa toca, entre os efeitos dela e o resultado atual do usuário.
    private static double distance(ArchetypeQuestion.Option option, Map<String, Double> userVector) {
        return option.effects().entrySet().stream()
                .mapToDouble(effect -> Math.abs(effect.getValue() - userVector.getOrDefault(effect.getKey(), 50.0)))
                .average()
                .orElse(0);
    }
}
