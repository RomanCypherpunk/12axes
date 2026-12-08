package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;

import com.twelveaxes.model.ArchetypeQuestion;
import com.twelveaxes.service.QuizDataService;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

// Banco das perguntas de arquétipo: 3 alternativas por espectro em cada tema, para o quiz mostrar as do campo do usuário.
@SpringBootTest
class ArchetypeBankTest {
    static final Set<String> SPECTRA = Set.of("Esquerda Radical", "Esquerda", "Centro", "Direita", "Extrema Direita",
            "Terceira Posição", "Libertário", "Anarquismo");
    static final Map<String, Set<String>> AXES = Map.of(
            "sociedade", Set.of("moral", "religiao", "imigracao"),
            "poder", Set.of("representacao", "estrutura", "poder"),
            "economia", Set.of("economia", "controle", "comercio"),
            "mundo", Set.of("diplomacia", "intervencao"),
            "tecnologia", Set.of("tecnologia"));
    static final List<String> LANGS = List.of("pt", "en", "es", "de", "it", "ru", "fr", "zh", "hi");

    @Autowired
    private QuizDataService dataService;

    private List<ArchetypeQuestion> bank() {
        return dataService.getArchetypeQuestions();
    }

    @Test
    void everyQuestionHasThreeOptionsPerSpectrum() {
        assertThat(bank()).extracting(ArchetypeQuestion::id).containsExactly("sociedade", "poder", "economia", "mundo", "tecnologia");
        for (ArchetypeQuestion question : bank()) {
            Map<String, Long> perSpectrum = question.options().stream()
                    .collect(Collectors.groupingBy(ArchetypeQuestion.Option::spectrum, Collectors.counting()));
            assertThat(perSpectrum.keySet()).as(question.id()).isEqualTo(SPECTRA);
            assertThat(perSpectrum.values()).as(question.id()).allMatch(count -> count == 3);
        }
    }

    @Test
    void effectsStayOnTheQuestionAxes() {
        for (ArchetypeQuestion question : bank()) {
            for (ArchetypeQuestion.Option option : question.options()) {
                assertThat(option.effects().keySet()).as(option.id()).isEqualTo(AXES.get(question.id()));
            }
        }
    }

    @Test
    void optionIdsAreUniqueAndFollowTheFormat() {
        List<String> ids = bank().stream().flatMap(q -> q.options().stream()).map(ArchetypeQuestion.Option::id).toList();
        assertThat(ids).doesNotHaveDuplicates()
                .allMatch(id -> id.matches("^(sociedade|poder|economia|mundo|tecnologia)-[a-z-]+-[123]$"));
    }

    @Test
    void optionsInsideASpectrumDiffer() {
        for (ArchetypeQuestion question : bank()) {
            Map<String, List<ArchetypeQuestion.Option>> perSpectrum = question.options().stream()
                    .collect(Collectors.groupingBy(ArchetypeQuestion.Option::spectrum));
            perSpectrum.values().forEach(options -> {
                for (int i = 0; i < options.size(); i++) {
                    for (int j = i + 1; j < options.size(); j++) {
                        var a = options.get(i);
                        var b = options.get(j);
                        double gap = a.effects().keySet().stream()
                                .mapToDouble(axis -> Math.abs(a.effects().get(axis) - b.effects().get(axis))).max().orElse(0);
                        assertThat(gap).as(a.id() + " x " + b.id()).isGreaterThanOrEqualTo(15);
                    }
                }
            });
        }
    }

    @Test
    void textIsShortAndTranslated() {
        for (ArchetypeQuestion question : bank()) {
            for (ArchetypeQuestion.Option option : question.options()) {
                for (String lang : LANGS) {
                    assertThat(option.text().get(lang)).as(option.id() + "/" + lang).isNotBlank().hasSizeLessThanOrEqualTo(48);
                }
            }
        }
    }
}
