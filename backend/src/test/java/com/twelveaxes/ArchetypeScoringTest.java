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
    void archetypeQuestionsComeFromTheirOwnEndpoint() {
        // As alternativas dependem das respostas (POST /api/archetype-options); o quiz não manda o banco.
        assertThat(dataService.getQuiz("short", "en").archetypeQuestions()).isEmpty();
    }

    @Test
    void eachChoiceCountsAsOneExtraAnswerOnEveryAxisItTouches() {
        var answers = neutralShortQuiz();
        var without = scoringService.score(new ResultRequest(answers, "short"));
        var with = scoringService.score(new ResultRequest(answers, "short", Map.of("economia", "economia-libertario-1")));

        // "Livre comércio e impostos mínimos" (leftPercent 9, 6 e 12): (3 × 50 + 9) / 4 = 39,8 (arredondado a 1 casa)
        assertThat(axis(with, "economia")).isEqualTo(39.8);
        assertThat(axis(with, "controle")).isEqualTo(39.0);
        assertThat(axis(with, "comercio")).isEqualTo(40.5);
        // Eixos que a alternativa não toca ficam iguais.
        assertThat(axis(with, "moral")).isEqualTo(axis(without, "moral"));
    }

    @Test
    void skippingKeepsTheResultUnchanged() {
        var answers = neutralShortQuiz();
        var skipped = scoringService.score(new ResultRequest(answers, "short", Map.of()));
        var legacy = scoringService.score(new ResultRequest(answers, "short"));
        assertThat(skipped).isEqualTo(legacy);
    }

    @Test
    // As letras do banco antigo (A–F) não valem mais.
    void unknownChoiceIsRejected() {
        var request = new ResultRequest(neutralShortQuiz(), "short", Map.of("economia", "F"));
        assertThatThrownBy(() -> scoringService.score(request)).isInstanceOf(ResponseStatusException.class);
    }
}
