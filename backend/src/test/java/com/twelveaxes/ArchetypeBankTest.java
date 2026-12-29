package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;

import com.twelveaxes.model.ArchetypeQuestion;
import com.twelveaxes.service.QuizDataService;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

// Árvores das perguntas de arquétipo: 9 temas, até 3 níveis, só a última alternativa pontua.
@SpringBootTest
class ArchetypeBankTest {
    static final List<String> THEMES = List.of("economia", "comercio", "estrutura", "representacao", "controle-social",
            "sociedade", "nacao", "geopolitica", "tecnologia");
    static final List<String> LANGS = List.of("pt", "en", "es", "de", "it", "ru", "fr", "zh", "hi", "ja");

    @Autowired
    private QuizDataService dataService;

    private List<ArchetypeQuestion> trees() {
        return dataService.getArchetypeQuestions();
    }

    // Todas as alternativas (de todos os níveis), com o nível de cada uma.
    private record Node(ArchetypeQuestion.Option option, int depth) {}

    private List<Node> nodes() {
        List<Node> out = new ArrayList<>();
        trees().forEach(tree -> collect(tree.options(), 1, out));
        return out;
    }

    private void collect(List<ArchetypeQuestion.Option> options, int depth, List<Node> out) {
        for (ArchetypeQuestion.Option option : options) {
            out.add(new Node(option, depth));
            if (option.next() != null) {
                collect(option.next().options(), depth + 1, out);
            }
        }
    }

    @Test
    void hasTheNineThemesInOrder() {
        assertThat(trees()).extracting(ArchetypeQuestion::id).containsExactlyElementsOf(THEMES);
    }

    @Test
    void depthIsAtMostThreeAndOnlyLeavesScore() {
        for (Node node : nodes()) {
            assertThat(node.depth()).as(node.option().id()).isLessThanOrEqualTo(3);
            if (node.option().isLeaf()) {
                assertThat(node.option().effects()).as(node.option().id()).isNotEmpty();
            } else {
                assertThat(node.option().effects()).as(node.option().id()).isNull();
                assertThat(node.option().next().options()).as(node.option().id()).isNotEmpty();
            }
        }
    }

    @Test
    void effectsPointToRealAxesInsideTheScale() {
        var axes = dataService.getAxes().stream().map(axis -> axis.id()).toList();
        for (Node node : nodes()) {
            if (node.option().isLeaf()) {
                node.option().effects().forEach((axis, value) -> {
                    assertThat(axes).as(node.option().id()).contains(axis);
                    assertThat(value).as(node.option().id() + "/" + axis).isBetween(0.0, 100.0);
                });
            }
        }
    }

    @Test
    void optionIdsAreUniqueAndStartWithTheirTheme() {
        List<String> ids = nodes().stream().map(node -> node.option().id()).toList();
        assertThat(ids).doesNotHaveDuplicates();
        for (ArchetypeQuestion tree : trees()) {
            List<Node> own = new ArrayList<>();
            collect(tree.options(), 1, own);
            assertThat(own).allSatisfy(node -> assertThat(node.option().id()).startsWith(tree.id() + "-"));
        }
    }

    @Test
    void everyTextIsShortAndTranslated() {
        List<java.util.Map<String, String>> texts = new ArrayList<>();
        trees().forEach(tree -> {
            texts.add(tree.label());
            texts.add(tree.text());
        });
        nodes().forEach(node -> {
            texts.add(node.option().text());
            if (node.option().next() != null) {
                texts.add(node.option().next().text());
            }
        });
        for (var text : texts) {
            for (String lang : LANGS) {
                assertThat(text.get(lang)).as(text.get("pt") + "/" + lang).isNotBlank().hasSizeLessThanOrEqualTo("zh".equals(lang) ? 24 : 60);
            }
        }
    }

    @Test
    void everyThemeExplainsItselfAndTheGlossaryTermIsInsideTheQuestionInEveryLanguage() {
        for (ArchetypeQuestion tree : trees()) {
            assertThat(tree.help()).as(tree.id() + " help").isNotNull();
            assertThat(tree.glossary()).as(tree.id() + " glossary").hasSize(1);
            var entry = tree.glossary().getFirst();
            for (String lang : LANGS) {
                assertThat(tree.help().get(lang)).as(tree.id() + " help " + lang).isNotBlank().hasSizeLessThanOrEqualTo(220);
                assertThat(entry.definition().get(lang)).as(tree.id() + " definition " + lang).isNotBlank().hasSizeLessThanOrEqualTo(200);
                assertThat(tree.text().get(lang)).as(tree.id() + " match " + lang).contains(entry.match().get(lang));
            }
            // O servidor devolve o trecho na posição certa do texto traduzido.
            var view = tree.view("en");
            assertThat(view.terms()).hasSize(1);
            assertThat(view.text().substring(view.terms().getFirst().start(), view.terms().getFirst().end())).isEqualTo(entry.match().get("en"));
        }
    }

    @Test
    void labelsOfLibertyAndTechnologyAreTheNamesOfTheirPoles() {
        var byId = trees().stream().collect(java.util.stream.Collectors.toMap(ArchetypeQuestion::id, tree -> tree));
        assertThat(byId.get("controle-social").label().get("pt")).isEqualTo("Liberdade");
        assertThat(byId.get("controle-social").label().get("en")).isEqualTo("Liberty");
        assertThat(byId.get("tecnologia").label().get("pt")).isEqualTo("Tecnologia");
        assertThat(byId.get("representacao").label().get("pt")).isEqualTo("Representação");
    }

    @Test
    void textOutsidePortugueseDoesNotMentionBrazilOnlyTerms() {
        List<String> texts = new ArrayList<>();
        nodes().forEach(node -> LANGS.stream().filter(lang -> !"pt".equals(lang)).forEach(lang -> texts.add(node.option().text().get(lang))));
        assertThat(texts).noneMatch(text -> text.contains("Amaz") || text.contains("Brasil") || text.contains("STF"));
    }
}
