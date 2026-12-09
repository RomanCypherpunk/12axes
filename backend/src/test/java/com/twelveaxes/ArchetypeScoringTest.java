package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import com.twelveaxes.model.AnswerValue;
import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.ResultRequest;
import com.twelveaxes.model.SubmittedAnswer;
import com.twelveaxes.service.QuizDataService;
import com.twelveaxes.service.ScoringService;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.web.server.ResponseStatusException;

@SpringBootTest
class ArchetypeScoringTest {
    @Autowired
    private QuizDataService dataService;

    @Autowired
    private ScoringService scoringService;

    // 3 perguntas por eixo, todas neutras: cada eixo começa em 50%.
    private List<SubmittedAnswer> neutralShortQuiz() {
        return dataService.getQuestions().stream()
                .collect(java.util.stream.Collectors.groupingBy(q -> q.axisId()))
                .values().stream()
                .flatMap(questions -> questions.stream().limit(3))
                .map(q -> new SubmittedAnswer(q.id(), AnswerValue.NEUTRAL))
                .toList();
    }

    private double axis(List<AxisResult> results, String axisId) {
        return results.stream().filter(r -> r.axisId().equals(axisId)).findFirst().orElseThrow().leftPercent();
    }

    @Test
    void archetypeTreesComeWithTheQuiz() {
        // As 9 árvores vão junto com o quiz, no idioma pedido e sem os efeitos.
        var trees = dataService.getQuiz("short", "en").archetypeQuestions();
        assertThat(trees).hasSize(9);
        assertThat(trees.getFirst().label()).isEqualTo("Economy");
        assertThat(trees.getFirst().options()).hasSize(5).allSatisfy(option -> assertThat(option.next()).isNotNull());
    }

    @Test
    void theFinalChoiceCountsAsTwoAnswersOnEveryAxisItTouches() {
        var answers = neutralShortQuiz();
        var without = scoringService.score(new ResultRequest(answers, "short"));
        // economia > Capitalismo de livre mercado > "Leis mínimas, mercado livre" (economia 10, controle 8)
        var with = scoringService.score(new ResultRequest(answers, "short", Map.of("economia", "economia-1-2")));

        // 3 perguntas neutras (50) + 1 escolha com peso 2: (3 × 50 + 2 × 10) / 5 = 34
        assertThat(axis(with, "economia")).isEqualTo(34.0);
        assertThat(axis(with, "controle")).isEqualTo(33.2);
        // Eixos que a escolha não toca ficam iguais.
        assertThat(axis(with, "comercio")).isEqualTo(axis(without, "comercio"));
        assertThat(axis(with, "moral")).isEqualTo(axis(without, "moral"));
    }

    @Test
    void aLeafCanTouchSeveralAxes() {
        var answers = neutralShortQuiz();
        // representacao > Uma elite preparada > Quem deve governar? > "Comando militar" (representação, diplomacia, poder)
        var with = scoringService.score(new ResultRequest(answers, "short", Map.of("representacao", "representacao-4-5")));
        // Militarista (diplomacia) e segurança (poder) puxam para cima; representação, para a autocracia.
        assertThat(axis(with, "diplomacia")).isGreaterThan(50.0);
        assertThat(axis(with, "poder")).isGreaterThan(50.0);
        assertThat(axis(with, "representacao")).isLessThan(50.0);
        assertThat(with.stream().filter(r -> List.of("representacao", "diplomacia", "poder").contains(r.axisId())))
                .allSatisfy(r -> assertThat(r.leftPercent()).isNotEqualTo(50.0));
    }

    @Test
    void intermediateChoicesAreAcceptedAndDoNotScore() {
        var answers = neutralShortQuiz();
        var onlyBranches = scoringService.score(new ResultRequest(answers, "short",
                Map.of("economia", "economia-1")));
        assertThat(onlyBranches).isEqualTo(scoringService.score(new ResultRequest(answers, "short")));
    }

    @Test
    void aWholePathScoresOnlyOnce() {
        var answers = neutralShortQuiz();
        var path = Map.of("economia", "economia-1", "economia-1", "economia-1-2");
        var viaPath = scoringService.score(new ResultRequest(answers, "short", path));
        var viaLeaf = scoringService.score(new ResultRequest(answers, "short", Map.of("economia", "economia-1-2")));
        assertThat(viaPath).isEqualTo(viaLeaf);
    }

    @Test
    void skippingKeepsTheResultUnchanged() {
        var answers = neutralShortQuiz();
        var skipped = scoringService.score(new ResultRequest(answers, "short", Map.of()));
        var legacy = scoringService.score(new ResultRequest(answers, "short"));
        assertThat(skipped).isEqualTo(legacy);
    }

    @Test
    // Ids do banco antigo (letras A–F e "economia-libertario-1") não valem mais, nem ids de outro tema.
    void unknownChoiceIsRejected() {
        for (String bad : List.of("F", "economia-libertario-1", "estrutura-1-1-1")) {
            var request = new ResultRequest(neutralShortQuiz(), "short", Map.of("economia", bad));
            assertThatThrownBy(() -> scoringService.score(request)).as(bad).isInstanceOf(ResponseStatusException.class);
        }
    }
}
