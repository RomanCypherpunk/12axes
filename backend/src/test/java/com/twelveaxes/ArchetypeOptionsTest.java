package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.AnswerValue;
import com.twelveaxes.model.ArchetypeOptionsRequest;
import com.twelveaxes.model.ArchetypeQuestion;
import com.twelveaxes.model.Pole;
import com.twelveaxes.model.SubmittedAnswer;
import com.twelveaxes.service.ArchetypeOptionsService;
import com.twelveaxes.service.QuizDataService;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class ArchetypeOptionsTest {
    @Autowired
    private QuizDataService dataService;

    @Autowired
    private ArchetypeOptionsService service;

    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    // Quiz curto respondido como um perfil: concorda com o polo esquerdo quando o eixo do perfil passa de 50.
    private List<SubmittedAnswer> answersLike(Map<String, Double> vector) {
        return dataService.getQuestions().stream()
                .collect(Collectors.groupingBy(q -> q.axisId()))
                .values().stream()
                .flatMap(questions -> questions.stream().limit(5))
                .map(q -> {
                    double left = vector.get(q.axisId());
                    boolean leftSide = left >= 50;
                    boolean strong = Math.abs(left - 50) >= 25;
                    AnswerValue agree = strong ? AnswerValue.STRONGLY_AGREE : AnswerValue.AGREE;
                    AnswerValue disagree = strong ? AnswerValue.STRONGLY_DISAGREE : AnswerValue.DISAGREE;
                    return new SubmittedAnswer(q.id(), (q.agreePole() == Pole.LEFT) == leftSide ? agree : disagree);
                })
                .toList();
    }

    private Map<String, Double> ideologyVector(String id) {
        return dataService.getIdeologyProfiles().get(id).vector();
    }

    private Map<String, String> spectrumById() {
        return dataService.getArchetypeQuestions().stream().flatMap(q -> q.options().stream())
                .collect(Collectors.toMap(ArchetypeQuestion.Option::id, ArchetypeQuestion.Option::spectrum));
    }

    @Test
    void anAnarchistSeesNoRightWingOptions() {
        var views = service.optionsFor(new ArchetypeOptionsRequest(answersLike(ideologyVector("anarquismo")), "short"), "pt");
        assertThat(views).hasSize(5);
        Map<String, String> spectrum = spectrumById();
        for (var view : views) {
            assertThat(view.options()).hasSizeBetween(3, 5);
            assertThat(view.options()).extracting(option -> spectrum.get(option.id()))
                    .doesNotContain("Direita", "Extrema Direita", "Libertário")
                    .contains("Anarquismo");
        }
    }

    @Test
    void endpointSendsOnlyIdsAndTexts() throws Exception {
        var request = new ArchetypeOptionsRequest(answersLike(ideologyVector("conservadorismo")), "short");
        String json = mvc.perform(post("/api/archetype-options?lang=en")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();
        assertThat(json).doesNotContain("spectrum").doesNotContain("effects").contains("\"options\"");
    }

    @Test
    void unknownQuestionIsRejected() throws Exception {
        var request = new ArchetypeOptionsRequest(List.of(new SubmittedAnswer("nao-existe", AnswerValue.AGREE)), "short");
        mvc.perform(post("/api/archetype-options")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isBadRequest());
    }
}
