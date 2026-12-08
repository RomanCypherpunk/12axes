package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;

import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.DimensionMatch;
import com.twelveaxes.service.DimensionMatcherService;
import com.twelveaxes.service.PersonalityMatcherService;
import com.twelveaxes.service.QuizDataService;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class DimensionMatcherServiceTest {
    @Autowired
    private QuizDataService dataService;

    @Autowired
    private DimensionMatcherService dimensionMatcherService;

    @Autowired
    private PersonalityMatcherService personalityMatcherService;

    @Autowired
    private com.twelveaxes.service.ProfileMatchScorer profileMatchScorer;

    private List<AxisResult> axesCom(List<Double> valores) {
        var axes = dataService.getAxes();
        return java.util.stream.IntStream.range(0, axes.size())
                .mapToObj(i -> {
                    var axis = axes.get(i);
                    double left = valores.get(i);
                    return new AxisResult(
                            axis.id(), axis.label(), axis.leftPole(), axis.rightPole(),
                            left, 100.0 - left,
                            left >= 50 ? axis.leftPole() : axis.rightPole(), "moderada");
                })
                .toList();
    }

    private List<AxisResult> perfilDeTeste() {
        return axesCom(List.of(96.3, 18.8, 43.8, 75.0, 57.5, 52.5, 15.0, 12.5, 20.0, 63.7, 8.8, 76.3));
    }

    @Test
    void dimensionsUseTheExpectedAxisGroups() {
        assertThat(DimensionMatcherService.POLITICAL_AXES).containsExactly(
                "estrutura", "representacao", "poder", "diplomacia", "imigracao",
                "intervencao", "tecnologia", "controle", "comercio", "religiao",
                "economia", "moral");
        assertThat(DimensionMatcherService.SOCIAL_AXES).containsExactly(
                "representacao", "moral", "religiao", "economia", "controle", "comercio",
                "imigracao", "poder", "tecnologia");
        assertThat(DimensionMatcherService.ECONOMIC_AXES).containsExactly(
                "economia", "controle", "comercio");
    }

    @Test
    void returnsThePoliticalSocialAndEconomicDimensions() {
        var dimensoes = dimensionMatcherService.findAll(perfilDeTeste(), QuizDataService.LANG_PT);

        assertThat(dimensoes).hasSize(3);
        assertThat(dimensoes).extracting(DimensionMatch::dimension)
                .containsExactly("political", "social", "economic");
        assertThat(dimensoes).allSatisfy(dimensao -> {
            assertThat(dimensao.match()).isNotNull();
            assertThat(dimensao.match().name()).isNotBlank();
            assertThat(dimensao.match().compatibility()).isBetween(0.0, 100.0);
        });
    }

    // Cada dimensao so sugere personalidades da area de atuacao correspondente.
    @Test
    void eachDimensionOnlySuggestsPersonalitiesFromItsCategories() {
        var dimensoes = dimensionMatcherService.findAll(perfilDeTeste(), QuizDataService.LANG_PT);

        assertThat(dimensoes).allSatisfy(dimensao -> {
            var categorias = switch (dimensao.dimension()) {
                case DimensionMatcherService.POLITICAL -> DimensionMatcherService.POLITICAL_CATEGORIES;
                case DimensionMatcherService.SOCIAL -> DimensionMatcherService.SOCIAL_CATEGORIES;
                default -> DimensionMatcherService.ECONOMIC_CATEGORIES;
            };
            assertThat(categorias).contains(dimensao.match().category());
        });
    }

    // Toda categoria do catalogo pertence a alguma dimensao; politico e ativista estao em duas.
    @Test
    void everyPersonalityCategoryBelongsToSomeDimension() {
        var todas = new java.util.ArrayList<String>();
        todas.addAll(DimensionMatcherService.POLITICAL_CATEGORIES);
        todas.addAll(DimensionMatcherService.SOCIAL_CATEGORIES);
        todas.addAll(DimensionMatcherService.ECONOMIC_CATEGORIES);

        assertThat(todas).containsOnlyOnce(
                "teorico", "filosofo", "religioso", "intelectual", "economista", "empresario");
        assertThat(todas.stream().filter("ativista"::equals)).hasSize(2);
        assertThat(todas.stream().filter("politico"::equals)).hasSize(2);
        assertThat(dataService.getPersonalities().stream().map(p -> p.category()).distinct().toList())
                .allMatch(todas::contains);
    }

    // Politica e social mostram quem tem a maior compatibilidade geral (12 eixos)
    // entre as categorias delas.
    @Test
    void politicalAndSocialPickTheHighestOverallCompatibilityInTheirCategories() {
        var axes = perfilDeTeste();
        var dimensoes = dimensionMatcherService.findAll(axes, QuizDataService.LANG_PT);
        var melhorPorCategoria = personalityMatcherService.findBestPerCategory(axes, QuizDataService.LANG_PT);

        assertThat(dimensoes).filteredOn(dimensao -> !dimensao.dimension().equals(DimensionMatcherService.ECONOMIC))
                .allSatisfy(dimensao -> {
            var categorias = switch (dimensao.dimension()) {
                case DimensionMatcherService.POLITICAL -> DimensionMatcherService.POLITICAL_CATEGORIES;
                default -> DimensionMatcherService.SOCIAL_CATEGORIES;
            };
            double maiorNota = melhorPorCategoria.stream()
                    .filter(match -> categorias.contains(match.category()))
                    .mapToDouble(match -> match.compatibility())
                    .max()
                    .orElseThrow();
            assertThat(dimensao.match().compatibility()).isEqualTo(maiorNota);
        });
    }

    // A economica mostra o mais compativel (12 eixos) entre economistas, politicos e
    // empresarios, sem repetir quem ja apareceu como destaque, na politica ou no social.
    @Test
    void economicDimensionPicksTheMostCompatibleNotAlreadyShown() {
        var axes = perfilDeTeste();
        var userVector = profileMatchScorer.userVectorFor(axes);
        var top = personalityMatcherService.findTopMatch(axes, QuizDataService.LANG_PT);
        var dimensoes = dimensionMatcherService.findAll(axes, QuizDataService.LANG_PT, top.personalityId());
        var jaMostrados = new java.util.HashSet<String>();
        jaMostrados.add(top.personalityId());
        dimensoes.stream()
                .filter(dimensao -> !dimensao.dimension().equals(DimensionMatcherService.ECONOMIC))
                .forEach(dimensao -> jaMostrados.add(dimensao.match().personalityId()));

        var esperado = dataService.getPersonalities().stream()
                .filter(p -> DimensionMatcherService.ECONOMIC_CATEGORIES.contains(p.category()))
                .filter(p -> !jaMostrados.contains(p.id()))
                .max(java.util.Comparator.comparingDouble(p -> profileMatchScorer.compatibility(
                        userVector, dataService.getPersonalityProfiles().get(p.id()).vector())))
                .orElseThrow();
        var economica = dimensoes.stream()
                .filter(dimensao -> dimensao.dimension().equals(DimensionMatcherService.ECONOMIC))
                .findFirst().orElseThrow();

        assertThat(economica.match().personalityId()).isEqualTo(esperado.id());
    }

    // A secao se chama "tambem proximos": repetir quem ja aparece como destaque
    // nao acrescenta nada ao leitor.
    @Test
    void dimensionMatchesNeverRepeatTheTopMatch() {
        var axes = perfilDeTeste();
        var top = personalityMatcherService.findTopMatch(axes, QuizDataService.LANG_PT);
        var dimensoes = dimensionMatcherService.findAll(axes, QuizDataService.LANG_PT, top.personalityId());

        assertThat(dimensoes)
                .isNotEmpty()
                .noneMatch(dimensao -> dimensao.match().personalityId().equals(top.personalityId()));
    }

    @Test
    void dimensionMatchesNeverRepeatEachOther() {
        var dimensoes = dimensionMatcherService.findAll(perfilDeTeste(), QuizDataService.LANG_PT);

        assertThat(dimensoes)
                .extracting(dimensao -> dimensao.match().personalityId())
                .doesNotHaveDuplicates();
    }

    @Test
    void everyDimensionMatchCarriesCategoryAndPortrait() {
        var dimensoes = dimensionMatcherService.findAll(perfilDeTeste(), QuizDataService.LANG_PT);

        assertThat(dimensoes).allSatisfy(dimensao -> {
            assertThat(dimensao.match().category()).isNotBlank();
            assertThat(dimensao.match().imagePath()).isNotBlank();
        });
    }

    // Todas as areas de atuacao aparecem, nao so tres.
    @Test
    void bestPerCategoryCoversEveryCategoryInTheCatalog() {
        var porCategoria = personalityMatcherService.findBestPerCategory(
                perfilDeTeste(), QuizDataService.LANG_PT);
        var categoriasDoCatalogo = dataService.getPersonalities().stream()
                .map(personality -> personality.category())
                .distinct()
                .toList();

        assertThat(porCategoria).hasSameSizeAs(categoriasDoCatalogo);
        assertThat(porCategoria).extracting(match -> match.category())
                .containsExactlyInAnyOrderElementsOf(categoriasDoCatalogo)
                .doesNotHaveDuplicates();
    }

    @Test
    void bestPerCategoryIsSortedByCompatibility() {
        var porCategoria = personalityMatcherService.findBestPerCategory(
                perfilDeTeste(), QuizDataService.LANG_PT);

        // Ordem pela porcentagem exibida; no empate vale a categoria (PersonalityOrderTest).
        assertThat(porCategoria)
                .extracting(match -> Math.round(match.compatibility()))
                .isSortedAccordingTo(java.util.Comparator.reverseOrder());
    }

    @Test
    void englishCatalogReturnsTheSameDimensions() {
        var en = dimensionMatcherService.findAll(perfilDeTeste(), QuizDataService.LANG_EN);

        assertThat(en).hasSize(3);
        assertThat(en).allSatisfy(dimensao -> assertThat(dimensao.match().name()).isNotBlank());
    }
}
