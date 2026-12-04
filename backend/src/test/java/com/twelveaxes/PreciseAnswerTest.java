package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.within;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.AnswerValue;
import com.twelveaxes.model.Pole;
import com.twelveaxes.model.Question;
import com.twelveaxes.model.ResultRequest;
import com.twelveaxes.model.SubmittedAnswer;
import com.twelveaxes.service.QuizDataService;
import com.twelveaxes.service.ScoringService;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

// Resposta precisa (barra deslizante): um valor de 0 a 100 de concordância no lugar de uma das cinco opções.
@SpringBootTest
@AutoConfigureMockMvc
class PreciseAnswerTest {
    @Autowired
    private QuizDataService dataService;

    @Autowired
    private ScoringService scoringService;

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    private Question firstQuestion() {
        return dataService.getQuestions().get(0);
    }

    // O quiz exige ao menos uma resposta por eixo: a pergunta testada mais uma neutra em cada um dos outros eixos.
    private List<SubmittedAnswer> withAnswer(SubmittedAnswer target) {
        Question question = firstQuestion();
        List<SubmittedAnswer> answers = new ArrayList<>(List.of(target));
        dataService.getQuestions().stream()
                .filter(q -> !q.axisId().equals(question.axisId()))
                .collect(Collectors.toMap(Question::axisId, q -> q, (first, second) -> first))
                .values()
                .forEach(q -> answers.add(new SubmittedAnswer(q.id(), AnswerValue.NEUTRAL)));
        return answers;
    }

    private String json(SubmittedAnswer answer) throws Exception {
        return objectMapper.writeValueAsString(new ResultRequest(withAnswer(answer)));
    }

    private double leftPercentOfFirstAxis(SubmittedAnswer answer) {
        Question question = firstQuestion();
        var results = scoringService.score(new ResultRequest(withAnswer(answer)));
        return results.stream().filter(axis -> axis.axisId().equals(question.axisId())).findFirst().orElseThrow().leftPercent();
    }

    @Test
    void valueOfFiftyEqualsNeutral() {
        String id = firstQuestion().id();
        assertThat(leftPercentOfFirstAxis(SubmittedAnswer.precise(id, 50.0)))
                .isCloseTo(leftPercentOfFirstAxis(new SubmittedAnswer(id, AnswerValue.NEUTRAL)), within(0.01));
    }

    @Test
    void valuesOnTheFiveStepsMatchTheEnum() {
        String id = firstQuestion().id();
        assertThat(leftPercentOfFirstAxis(SubmittedAnswer.precise(id, 100.0)))
                .isCloseTo(leftPercentOfFirstAxis(new SubmittedAnswer(id, AnswerValue.STRONGLY_AGREE)), within(0.01));
        assertThat(leftPercentOfFirstAxis(SubmittedAnswer.precise(id, 75.0)))
                .isCloseTo(leftPercentOfFirstAxis(new SubmittedAnswer(id, AnswerValue.AGREE)), within(0.01));
        assertThat(leftPercentOfFirstAxis(SubmittedAnswer.precise(id, 0.0)))
                .isCloseTo(leftPercentOfFirstAxis(new SubmittedAnswer(id, AnswerValue.STRONGLY_DISAGREE)), within(0.01));
    }

    @Test
    void valueBetweenStepsScoresBetweenThem() {
        String id = firstQuestion().id();
        double agree = leftPercentOfFirstAxis(new SubmittedAnswer(id, AnswerValue.AGREE));
        double neutral = leftPercentOfFirstAxis(new SubmittedAnswer(id, AnswerValue.NEUTRAL));
        double between = leftPercentOfFirstAxis(SubmittedAnswer.precise(id, 62.5));
        assertThat(between).isCloseTo((agree + neutral) / 2.0, within(0.01));
    }

    @Test
    void agreeingMovesTowardTheAgreePole() {
        Question question = firstQuestion();
        double left = leftPercentOfFirstAxis(SubmittedAnswer.precise(question.id(), 90.0));
        if (question.agreePole() == Pole.LEFT) {
            assertThat(left).isGreaterThan(50.0);
        } else {
            assertThat(left).isLessThan(50.0);
        }
    }

    @Test
    void impactUsesTheValueAndReportsTheNearestOption() {
        String id = firstQuestion().id();
        var impacts = scoringService.answerImpacts(new ResultRequest(withAnswer(SubmittedAnswer.precise(id, 90.0))), "pt");
        var impact = impacts.values().stream().flatMap(List::stream).filter(i -> i.questionId().equals(id)).findFirst().orElseThrow();
        assertThat(impact.answer()).isEqualTo(AnswerValue.STRONGLY_AGREE);
        assertThat(Math.abs(impact.impact())).isCloseTo(40.0, within(0.01));
    }

    @Test
    void apiAcceptsAValueInsteadOfAnAnswer() throws Exception {
        String id = firstQuestion().id();
        mvc.perform(post("/api/results").contentType(MediaType.APPLICATION_JSON)
                        .content(json(SubmittedAnswer.precise(id, 20.5))))
                .andExpect(status().isOk());
    }

    @Test
    void apiStillAcceptsTheOldEnumAnswer() throws Exception {
        String id = firstQuestion().id();
        mvc.perform(post("/api/results").contentType(MediaType.APPLICATION_JSON)
                        .content(json(new SubmittedAnswer(id, AnswerValue.AGREE))))
                .andExpect(status().isOk());
    }

    @Test
    void apiRejectsInvalidAnswers() throws Exception {
        String id = firstQuestion().id();
        for (String body : List.of(
                "{\"questionId\":\"" + id + "\"}",
                "{\"questionId\":\"" + id + "\",\"answer\":\"AGREE\",\"value\":50}",
                "{\"questionId\":\"" + id + "\",\"value\":-1}",
                "{\"questionId\":\"" + id + "\",\"value\":100.5}",
                "{\"questionId\":\"" + id + "\",\"value\":\"muito\"}")) {
            mvc.perform(post("/api/results").contentType(MediaType.APPLICATION_JSON)
                            .content("{\"answers\":[" + body + "]}"))
                    .andExpect(status().isBadRequest());
        }
    }
}
