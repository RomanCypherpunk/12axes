package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.AnswerValue;
import com.twelveaxes.model.QuizPayload;
import com.twelveaxes.model.QuizResult;
import com.twelveaxes.model.ResultRequest;
import com.twelveaxes.model.SubmittedAnswer;
import com.twelveaxes.service.QuizDataService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class QuizLocalizationTest {
    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private QuizDataService dataService;

    @Test
    void quizInSpanishHasSpanishLabelsAndNeverFallsBackToPortuguese() throws Exception {
        String body = mockMvc.perform(get("/api/quiz").param("lang", "es").param("variant", "extreme"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);
        QuizPayload portuguese = dataService.getQuiz("extreme", "pt");

        assertThat(quiz.description()).contains("ejes políticos");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("De acuerdo"));
        var portugueseTexts = portuguese.questions().stream().map(question -> question.text()).toList();
        assertThat(quiz.questions()).noneMatch(question -> portugueseTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
    }

    @Test
    void spanishVariantsNormalizeToSpanish() {
        assertThat(QuizDataService.normalizeLang("es")).isEqualTo("es");
        assertThat(QuizDataService.normalizeLang("es-AR")).isEqualTo("es");
    }

    @Test
    void quizInGermanHasGermanLabelsAndNeverFallsBackToPortuguese() throws Exception {
        String body = mockMvc.perform(get("/api/quiz").param("lang", "de").param("variant", "extreme"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);
        QuizPayload portuguese = dataService.getQuiz("extreme", "pt");
        QuizPayload english = dataService.getQuiz("extreme", "en");

        assertThat(quiz.description()).contains("politischen Achsen");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("Stimme zu"));
        var portugueseTexts = portuguese.questions().stream().map(question -> question.text()).toList();
        var englishTexts = english.questions().stream().map(question -> question.text()).toList();
        assertThat(quiz.questions()).noneMatch(question -> portugueseTexts.contains(question.text()));
        assertThat(quiz.questions()).noneMatch(question -> englishTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
    }

    @Test
    void quizInItalianHasItalianLabelsAndNeverFallsBackToPortuguese() throws Exception {
        String body = mockMvc.perform(get("/api/quiz").param("lang", "it").param("variant", "extreme"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);
        QuizPayload portuguese = dataService.getQuiz("extreme", "pt");
        QuizPayload english = dataService.getQuiz("extreme", "en");

        assertThat(quiz.description()).contains("assi politici");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("D'accordo"));
        var portugueseTexts = portuguese.questions().stream().map(question -> question.text()).toList();
        var englishTexts = english.questions().stream().map(question -> question.text()).toList();
        assertThat(quiz.questions()).noneMatch(question -> portugueseTexts.contains(question.text()));
        assertThat(quiz.questions()).noneMatch(question -> englishTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
    }

    @Test
    void quizInRussianHasRussianLabelsAndNeverFallsBackToPortuguese() throws Exception {
        String body = mockMvc.perform(get("/api/quiz").param("lang", "ru").param("variant", "extreme"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);
        QuizPayload portuguese = dataService.getQuiz("extreme", "pt");
        QuizPayload english = dataService.getQuiz("extreme", "en");

        assertThat(quiz.description()).contains("политическим осям");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("Согласен(-на)"));
        var portugueseTexts = portuguese.questions().stream().map(question -> question.text()).toList();
        var englishTexts = english.questions().stream().map(question -> question.text()).toList();
        assertThat(quiz.questions()).noneMatch(question -> portugueseTexts.contains(question.text()));
        assertThat(quiz.questions()).noneMatch(question -> englishTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
    }

    @Test
    void quizInFrenchHasFrenchLabelsAndNeverFallsBackToPortuguese() throws Exception {
        String body = mockMvc.perform(get("/api/quiz").param("lang", "fr").param("variant", "extreme"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);
        QuizPayload portuguese = dataService.getQuiz("extreme", "pt");
        QuizPayload english = dataService.getQuiz("extreme", "en");

        assertThat(quiz.description()).contains("axes politiques");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("D’accord"));
        var portugueseTexts = portuguese.questions().stream().map(question -> question.text()).toList();
        var englishTexts = english.questions().stream().map(question -> question.text()).toList();
        assertThat(quiz.questions()).noneMatch(question -> portugueseTexts.contains(question.text()));
        assertThat(quiz.questions()).noneMatch(question -> englishTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
    }

    @Test
    void quizInChineseHasChineseLabelsAndNeverFallsBackToPortuguese() throws Exception {
        String body = mockMvc.perform(get("/api/quiz").param("lang", "zh").param("variant", "extreme"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);
        QuizPayload portuguese = dataService.getQuiz("extreme", "pt");
        QuizPayload english = dataService.getQuiz("extreme", "en");

        assertThat(quiz.description()).contains("政治轴");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("非常同意"));
        var portugueseTexts = portuguese.questions().stream().map(question -> question.text()).toList();
        var englishTexts = english.questions().stream().map(question -> question.text()).toList();
        assertThat(quiz.questions()).noneMatch(question -> portugueseTexts.contains(question.text()));
        assertThat(quiz.questions()).noneMatch(question -> englishTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
    }

    @Test
    void quizInJapaneseHasJapaneseLabelsAndNeverFallsBack() {
        QuizPayload quiz = dataService.getQuiz("extreme", "ja");
        var otherTexts = java.util.stream.Stream.of("pt", "en")
                .flatMap(lang -> dataService.getQuiz("extreme", lang).questions().stream().map(question -> question.text()))
                .toList();

        assertThat(quiz.description()).contains("政治的な軸");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("強くそう思う"));
        assertThat(quiz.questions()).noneMatch(question -> otherTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
        assertThat(quiz.questions()).anyMatch(question -> !question.terms().isEmpty());
        assertThat(quiz.questions()).anyMatch(question -> question.terms().stream()
                .anyMatch(term -> question.text().substring(term.start(), term.end()).equals("AI")));
        assertThat(QuizDataService.normalizeLang("ja-JP")).isEqualTo("ja");
    }

    @Test
    void quizInHindiHasHindiLabelsAndNeverFallsBack() {
        QuizPayload quiz = dataService.getQuiz("extreme", "hi");
        var otherTexts = java.util.stream.Stream.of("pt", "en")
                .flatMap(lang -> dataService.getQuiz("extreme", lang).questions().stream().map(question -> question.text()))
                .toList();

        assertThat(quiz.description()).contains("राजनीतिक अक्षों");
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("पूरी तरह सहमत"));
        assertThat(quiz.questions()).noneMatch(question -> otherTexts.contains(question.text()));
        assertThat(quiz.questions()).allMatch(question -> question.help() != null);
        assertThat(quiz.questions()).anyMatch(question -> !question.terms().isEmpty());
        assertThat(QuizDataService.normalizeLang("hi-IN")).isEqualTo("hi");
    }

    @Test
    void chineseVariantsNormalizeToChinese() {
        assertThat(QuizDataService.normalizeLang("zh")).isEqualTo("zh");
        assertThat(QuizDataService.normalizeLang("zh-CN")).isEqualTo("zh");
        assertThat(QuizDataService.normalizeLang("zh-Hans")).isEqualTo("zh");
    }

    @Test
    void frenchVariantsNormalizeToFrench() {
        assertThat(QuizDataService.normalizeLang("fr")).isEqualTo("fr");
        assertThat(QuizDataService.normalizeLang("fr-FR")).isEqualTo("fr");
        assertThat(QuizDataService.normalizeLang("fr-CA")).isEqualTo("fr");
    }

    @Test
    void russianVariantsNormalizeToRussian() {
        assertThat(QuizDataService.normalizeLang("ru")).isEqualTo("ru");
        assertThat(QuizDataService.normalizeLang("ru-RU")).isEqualTo("ru");
    }

    @Test
    void italianVariantsNormalizeToItalian() {
        assertThat(QuizDataService.normalizeLang("it")).isEqualTo("it");
        assertThat(QuizDataService.normalizeLang("it-CH")).isEqualTo("it");
    }

    @Test
    void germanVariantsNormalizeToGerman() {
        assertThat(QuizDataService.normalizeLang("de")).isEqualTo("de");
        assertThat(QuizDataService.normalizeLang("de-AT")).isEqualTo("de");
        assertThat(QuizDataService.normalizeLang("de-CH")).isEqualTo("de");
    }

    @Test
    void quizInEnglishReturnsTranslatedAxesQuestionsAndOptions() throws Exception {
        String body = mockMvc.perform(get("/api/quiz").param("lang", "en"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);

        assertThat(quiz.description()).contains("political axes");
        assertThat(quiz.axes()).anySatisfy(axis -> assertThat(axis.label()).isEqualTo("Structure"));
        assertThat(quiz.answerOptions()).anySatisfy(option -> assertThat(option.label()).isEqualTo("Strongly agree"));
        assertThat(quiz.questions()).noneMatch(question -> question.text().contains("Brasil"));
        assertThat(quiz.questions()).noneMatch(question -> question.text().contains("STF"));
    }

    @Test
    void quizInPortugueseKeepsBrazilianReferences() throws Exception {
        String body = mockMvc.perform(get("/api/quiz"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizPayload quiz = objectMapper.readValue(body, QuizPayload.class);

        assertThat(quiz.questions()).anyMatch(question -> question.text().contains("Brasil"));
        assertThat(quiz.questions()).anyMatch(question -> question.text().contains("STF"));
    }

    @Test
    void everyQuestionAndEntityHasEnglishTranslation() {
        assertThat(dataService.getQuestionsForLang("en"))
                .noneMatch(question -> question.text().contains("Brasil") || question.text().contains(" deveria "));
        assertThat(dataService.getIdeologies("en")).hasSameSizeAs(dataService.getIdeologies());
        assertThat(dataService.getCountries("en")).hasSameSizeAs(dataService.getCountries());
        assertThat(dataService.getPersonalities("en")).hasSameSizeAs(dataService.getPersonalities());
        assertThat(dataService.getCountries("en"))
                .anySatisfy(country -> assertThat(country.name()).isEqualTo("Brazil"));
    }

    @Test
    void resultsInEnglishReturnTranslatedAxesAndMatches() throws Exception {
        QuizPayload quiz = objectMapper.readValue(
                mockMvc.perform(get("/api/quiz").param("lang", "en"))
                        .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8),
                QuizPayload.class);

        List<SubmittedAnswer> answers = quiz.questions().stream()
                .collect(java.util.stream.Collectors.groupingBy(q -> q.axisId()))
                .values().stream()
                .flatMap(group -> group.stream().limit(3))
                .map(question -> new SubmittedAnswer(question.id(), AnswerValue.NEUTRAL))
                .toList();

        String body = mockMvc.perform(post("/api/results")
                        .param("lang", "en")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(new ResultRequest(answers, "short"))))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(java.nio.charset.StandardCharsets.UTF_8);
        QuizResult result = objectMapper.readValue(body, QuizResult.class);

        assertThat(result.axes()).anySatisfy(axis -> assertThat(axis.label()).isEqualTo("Structure"));
        assertThat(result.axes()).allSatisfy(axis -> assertThat(axis.intensity())
                .isIn("Balanced", "Leaning", "Strong", "Very strong"));
        assertThat(result.topMatch().longDescription()).contains("Compatibility indicates");
    }

    @Test
    void unknownLangFallsBackToPortuguese() throws Exception {
        mockMvc.perform(get("/api/quiz").param("lang", "xx"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.description").value(org.hamcrest.Matchers.containsString("eixos políticos")));
    }
}
