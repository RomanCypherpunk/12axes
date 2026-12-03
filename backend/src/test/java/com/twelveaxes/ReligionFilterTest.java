package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.PersonalityMatch;
import com.twelveaxes.model.QuizResult;
import com.twelveaxes.service.QuizDataService;
import com.twelveaxes.service.ReligionFilter;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class ReligionFilterTest {
    // Vetor muito religioso (religiao = 11.3 no polo irreligioso).
    private static final String RELIGIOUS_VECTOR = "88.8,13.8,40,87.5,68.8,41.3,20,25,41.3,11.3,10,82.5";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private QuizDataService dataService;

    // ---------- catalogos ----------

    @Test
    void everyProfileHasOnlyAllowedReligions() {
        catalogReligions().forEach((id, religions) -> assertThat(religions)
                .as("%s precisa do campo religions (use [] se nao houver vinculo)", id)
                .isNotNull()
                .allSatisfy(religion -> assertThat(religion).isIn(ReligionFilter.ALLOWED))
                .doesNotHaveDuplicates());
    }

    // Perfil inclinado ao polo religioso precisa dizer qual tradicao representa.
    // O valor vem de pesquisa, nunca do vetor: o vetor so torna o campo obrigatorio.
    @Test
    void religiousProfilesDeclareAtLeastOneReligion() {
        Map<String, Map<String, Double>> vectors = Stream.of(
                        dataService.getPersonalityProfiles().entrySet().stream()
                                .collect(Collectors.toMap(e -> "personality:" + e.getKey(), e -> e.getValue().vector())),
                        dataService.getCountryProfiles().entrySet().stream()
                                .collect(Collectors.toMap(e -> "country:" + e.getKey(), e -> e.getValue().vector())),
                        dataService.getIdeologyProfiles().entrySet().stream()
                                .collect(Collectors.toMap(e -> "ideology:" + e.getKey(), e -> e.getValue().vector())),
                        dataService.getPartyProfiles().entrySet().stream()
                                .collect(Collectors.toMap(e -> "party:" + e.getKey(), e -> e.getValue().vector())))
                .flatMap(map -> map.entrySet().stream())
                .collect(Collectors.toMap(Map.Entry::getKey, Map.Entry::getValue));

        catalogReligions().forEach((id, religions) -> {
            Map<String, Double> vector = vectors.get(id);
            if (vector != null && vector.get("religiao") <= ReligionFilter.RELIGIOUS_THRESHOLD) {
                assertThat(religions)
                        .as("%s tem religiao=%.1f (<= %.0f) e precisa de ao menos uma religiao",
                                id, vector.get("religiao"), ReligionFilter.RELIGIOUS_THRESHOLD)
                        .isNotEmpty();
            }
        });
    }

    // "only" exige ao menos uma religiao selecionavel ao lado dele.
    @Test
    void onlyMarkerComesWithASelectableReligion() {
        catalogReligions().forEach((id, religions) -> {
            if (religions.contains(ReligionFilter.ONLY)) {
                assertThat(religions)
                        .as("%s usa 'only' sem uma religiao selecionavel (ou 'other', para xintoismo e afins)", id)
                        .anyMatch(r -> ReligionFilter.SELECTABLE.contains(r) || r.equals("other"));
            }
        });
    }

    @Test
    void englishCatalogKeepsTheSameReligions() {
        var pt = dataService.getPersonalities(QuizDataService.LANG_PT);
        var en = dataService.getPersonalities(QuizDataService.LANG_EN);
        for (int i = 0; i < pt.size(); i++) {
            assertThat(en.get(i).religions()).isEqualTo(pt.get(i).religions());
        }
    }

    // ---------- regra do filtro ----------

    @Test
    void filterExcludesOnlyOtherSelectableReligions() {
        assertThat(ReligionFilter.allows(List.of("sunni"), "catholic")).isFalse();
        assertThat(ReligionFilter.allows(List.of("sunni", "other"), "catholic")).isFalse();
        assertThat(ReligionFilter.allows(List.of("catholic", "judaism"), "judaism")).isTrue();
        assertThat(ReligionFilter.allows(List.of(), "catholic")).isTrue();
        // "other" sozinho (Aristoteles, Confucio...) continua aparecendo para qualquer religiao.
        assertThat(ReligionFilter.allows(List.of("other"), "islam")).isTrue();
        assertThat(ReligionFilter.allows(List.of("sunni"), null)).isTrue();
    }

    @Test
    void onlyMarkerShowsTheProfileSolelyToItsReligion() {
        List<String> zionism = List.of("judaism", ReligionFilter.ONLY);
        assertThat(ReligionFilter.allows(zionism, "judaism")).isTrue();
        assertThat(ReligionFilter.allows(zionism, "catholic")).isFalse();
        assertThat(ReligionFilter.allows(zionism, "islam")).isFalse();
        // "nenhuma" e sem escolha: o perfil exclusivo some.
        assertThat(ReligionFilter.allows(zionism, null)).isFalse();
        // Varias religioes listadas: aparece para qualquer uma delas.
        List<String> shared = List.of("catholic", "judaism", ReligionFilter.ONLY);
        assertThat(ReligionFilter.allows(shared, "judaism")).isTrue();
        assertThat(ReligionFilter.allows(shared, "catholic")).isTrue();
        assertThat(ReligionFilter.allows(shared, "islam")).isFalse();
        assertThat(ReligionFilter.allows(shared, null)).isFalse();
    }

    @Test
    void unknownOrMissingPreferenceMeansNoFilter() {
        assertThat(ReligionFilter.normalize(null)).isNull();
        assertThat(ReligionFilter.normalize("xyz")).isNull();
        assertThat(ReligionFilter.normalize("other")).isEqualTo("other");
        assertThat(ReligionFilter.normalize(" Catholic ")).isEqualTo("catholic");
        // Links antigos com religion=christianity continuam valendo (qualquer denominacao crista).
        assertThat(ReligionFilter.normalize(" Christianity ")).isEqualTo("christianity");
    }

    @Test
    void denominationFilterSeparatesCatholicProtestantAndOrthodox() {
        List<String> luther = List.of("protestant");
        List<String> aquinas = List.of("catholic");
        List<String> dostoevsky = List.of("orthodox");
        List<String> anglican = List.of("protestant", "catholic");

        assertThat(ReligionFilter.allows(luther, "catholic")).isFalse();
        assertThat(ReligionFilter.allows(luther, "protestant")).isTrue();
        assertThat(ReligionFilter.allows(aquinas, "protestant")).isFalse();
        assertThat(ReligionFilter.allows(aquinas, "orthodox")).isFalse();
        assertThat(ReligionFilter.allows(dostoevsky, "orthodox")).isTrue();
        // Perfil ambiguo (duas denominacoes) aparece para as duas.
        assertThat(ReligionFilter.allows(anglican, "catholic")).isTrue();
        assertThat(ReligionFilter.allows(anglican, "protestant")).isTrue();
        assertThat(ReligionFilter.allows(anglican, "orthodox")).isFalse();
        // Sem religiao escolhida (ou outra religiao), nenhum perfil cristao e escondido pelas denominacoes.
        assertThat(ReligionFilter.allows(luther, null)).isTrue();
        assertThat(ReligionFilter.allows(luther, "islam")).isFalse();
    }

    @Test
    void otherPlusOnlyHidesFromEveryReligionButShowsToNoReligion() {
        List<String> shinto = List.of("other", ReligionFilter.ONLY);
        for (String religion : ReligionFilter.SELECTABLE) {
            assertThat(ReligionFilter.allows(shinto, religion)).as(religion).isFalse();
        }
        assertThat(ReligionFilter.allows(shinto, "christianity")).isFalse();
        assertThat(ReligionFilter.allows(shinto, null)).isTrue();
        // Sem o "only", "other" segue sendo curinga.
        assertThat(ReligionFilter.allows(List.of("other"), "catholic")).isTrue();
    }

    // "Outra religiao": some quem e ligado a uma religiao selecionavel, ficam so "other" e os seculares.
    @Test
    void otherReligionKeepsOnlyOtherAndSecularProfiles() {
        assertThat(ReligionFilter.allows(List.of("other"), "other")).isTrue();
        assertThat(ReligionFilter.allows(List.of(), "other")).isTrue();
        assertThat(ReligionFilter.allows(List.of("other", ReligionFilter.ONLY), "other")).isTrue();
        assertThat(ReligionFilter.allows(List.of("catholic"), "other")).isFalse();
        // "other" junto de uma religiao selecionavel (Roma, Japao) aparece para quem escolheu "Outra religiao".
        assertThat(ReligionFilter.allows(List.of("sunni", "other"), "other")).isTrue();
        assertThat(ReligionFilter.allows(List.of("judaism", ReligionFilter.ONLY), "other")).isFalse();
        // As demais preferencias seguem como antes.
        assertThat(ReligionFilter.allows(List.of("other"), "catholic")).isTrue();
        assertThat(ReligionFilter.allows(List.of("other", ReligionFilter.ONLY), "catholic")).isFalse();
    }

    // A marca "other" de um perfil vale para quem escolheu "Outra religiao": ela diz que o perfil inclui religioes fora das
    // selecionaveis (Roma pagã, xintoismo, candomble...) ou nao depende de nenhuma (ideologia neutra). Issue #443:
    // o Nacional-Liberalismo sumia para esse usuario.
    @Test
    void theOtherTagOfAProfileMakesItVisibleToOtherReligion() {
        assertThat(ReligionFilter.allows(List.of("sunni", "other"), "other")).isTrue();
        assertThat(ReligionFilter.allows(List.of("catholic", "protestant", "orthodox", "other"), "other")).isTrue();
        List<String> neutral = new java.util.ArrayList<>(ReligionFilter.SELECTABLE);
        neutral.add("other");
        assertThat(ReligionFilter.allows(neutral, "other")).isTrue();
        // "other" + "only" (Punjab: sikhismo e hinduismo) fica exclusivo, e aparece para quem escolheu "outra".
        assertThat(ReligionFilter.allows(List.of("other", "hinduism", ReligionFilter.ONLY), "other")).isTrue();
        // Sem a marca, perfil ligado a religiao especifica continua escondido de "Outra religiao".
        assertThat(ReligionFilter.allows(List.of("sunni"), "other")).isFalse();
        assertThat(ReligionFilter.allows(ReligionFilter.CHRISTIAN, "other")).isFalse();
        assertThat(ReligionFilter.allows(ReligionFilter.SELECTABLE, "other")).isFalse();
        assertThat(ReligionFilter.allows(List.of("judaism", ReligionFilter.ONLY), "other")).isFalse();
        // As outras preferencias nao mudam: "other" junto de uma religiao continua so informativo para quem escolheu outra.
        assertThat(ReligionFilter.allows(List.of("sunni", "other"), "catholic")).isFalse();
        assertThat(ReligionFilter.allows(neutral, "catholic")).isTrue();
        assertThat(ReligionFilter.allows(neutral, null)).isTrue();
    }

    // Ideologia neutra (as 7 religioes selecionaveis, sem "only") tambem leva "other", senao some para "Outra religiao".
    @Test
    void everyReligionNeutralIdeologyAlsoCarriesTheOtherTag() {
        var neutral = dataService.getIdeologies().stream()
                .filter(i -> i.religions().containsAll(ReligionFilter.SELECTABLE) && !i.religions().contains(ReligionFilter.ONLY))
                .toList();

        assertThat(neutral).as("o catalogo tem ideologias neutras").isNotEmpty();
        assertThat(neutral).allSatisfy(i -> assertThat(i.religions())
                .as("%s e neutra e precisa de 'other' para aparecer com 'Outra religiao'", i.id())
                .contains("other"));
    }

    @Test
    void nationalLiberalismShowsUpForOtherReligionWhenTheAnswersMatchIt() throws Exception {
        Map<String, Double> vector = dataService.getIdeologyProfiles().get("nacional-liberalismo").vector();
        String values = dataService.getAxes("pt").stream()
                .map(axis -> String.valueOf(Math.round(vector.get(axis.id()))))
                .collect(Collectors.joining(","));

        for (String religion : new String[] {null, "other", "catholic", "islam"}) {
            var request = get("/api/results/by-axes").param("v", values);
            if (religion != null) {
                request = request.param("religion", religion);
            }
            String body = mockMvc.perform(request).andExpect(status().isOk())
                    .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
            QuizResult result = objectMapper.readValue(body, QuizResult.class);

            assertThat(result.topMatch().ideologyId()).as("religion=%s", religion).isEqualTo("nacional-liberalismo");
        }
    }

    @Test
    void hinduismIsASelectableReligionLikeTheOthers() {
        assertThat(ReligionFilter.normalize("hinduism")).isEqualTo("hinduism");
        assertThat(ReligionFilter.normalize(" Hinduism ")).isEqualTo("hinduism");
        assertThat(ReligionFilter.SELECTABLE).contains("hinduism");
        assertThat(ReligionFilter.ALLOWED).contains("hinduism");
        assertThat(ReligionFilter.allows(List.of("hinduism"), "hinduism")).isTrue();
        assertThat(ReligionFilter.allows(List.of("hinduism"), "islam")).isFalse();
        assertThat(ReligionFilter.allows(List.of("sunni"), "hinduism")).isFalse();
        assertThat(ReligionFilter.allows(List.of("hinduism", ReligionFilter.ONLY), "hinduism")).isTrue();
        assertThat(ReligionFilter.allows(List.of("hinduism", ReligionFilter.ONLY), null)).isFalse();
        // Perfil sem religiao selecionavel (ou so "other") continua aparecendo para o hinduista.
        assertThat(ReligionFilter.allows(List.of(), "hinduism")).isTrue();
        assertThat(ReligionFilter.allows(List.of("other"), "hinduism")).isTrue();
    }

    @Test
    void neutralIdeologiesListEverySelectableReligion() {
        var neutral = dataService.getIdeologies(QuizDataService.LANG_PT).stream()
                .filter(i -> i.religions().containsAll(
                        List.of("catholic", "protestant", "orthodox", "judaism", "sunni", "shia", "buddhism")))
                .toList();
        assertThat(neutral).isNotEmpty();
        assertThat(neutral).allSatisfy(i -> assertThat(i.religions())
                .as("%s e neutra mas nao lista todas as religioes selecionaveis", i.id())
                .containsAll(ReligionFilter.SELECTABLE));
    }

    @Test
    void severalReligionsShowAnyProfileThatMatchesOneOfThem() {
        assertThat(ReligionFilter.normalize("protestant, Catholic,catholic,xyz")).isEqualTo("catholic,protestant");
        assertThat(ReligionFilter.normalize("xyz,")).isNull();

        String both = ReligionFilter.normalize("catholic,protestant");
        assertThat(ReligionFilter.allows(List.of("catholic"), both)).isTrue();
        assertThat(ReligionFilter.allows(List.of("protestant"), both)).isTrue();
        assertThat(ReligionFilter.allows(List.of("catholic", "protestant"), both)).isTrue();
        // Outra religiao selecionavel some; laico e "other" continuam.
        assertThat(ReligionFilter.allows(List.of("sunni"), both)).isFalse();
        assertThat(ReligionFilter.allows(List.of(), both)).isTrue();
        assertThat(ReligionFilter.allows(List.of("other"), both)).isTrue();
        // Marcador "only": aparece para quem escolheu uma das religioes listadas.
        assertThat(ReligionFilter.allows(List.of("protestant", "only"), both)).isTrue();
        assertThat(ReligionFilter.allows(List.of("judaism", "only"), both)).isFalse();
        // "Outra religiao" junto de uma religiao: mantem os seculares e quem combina com a religiao.
        String mixed = ReligionFilter.normalize("buddhism,other");
        assertThat(ReligionFilter.allows(List.of("buddhism"), mixed)).isTrue();
        assertThat(ReligionFilter.allows(List.of("sunni"), mixed)).isFalse();
        assertThat(ReligionFilter.allows(List.of("other"), mixed)).isTrue();
    }

    @Test
    void legacyChristianityPreferenceAcceptsAnyDenomination() {
        assertThat(ReligionFilter.allows(List.of("protestant"), "christianity")).isTrue();
        assertThat(ReligionFilter.allows(List.of("orthodox"), "christianity")).isTrue();
        assertThat(ReligionFilter.allows(List.of("sunni"), "christianity")).isFalse();
        assertThat(ReligionFilter.allows(List.of("judaism", ReligionFilter.ONLY), "christianity")).isFalse();
    }

    @Test
    void islamIsDividedIntoSunniAndShia() {
        assertThat(ReligionFilter.SELECTABLE).contains("sunni", "shia").doesNotContain("islam");
        assertThat(ReligionFilter.ALLOWED).contains("sunni", "shia").doesNotContain("islam");
        assertThat(ReligionFilter.normalize("shia, Sunni,shia")).isEqualTo("sunni,shia");
        // Profile tied to one branch: hidden for the other, shown to its own and to everyone without a preference.
        assertThat(ReligionFilter.allows(List.of("sunni"), "sunni")).isTrue();
        assertThat(ReligionFilter.allows(List.of("sunni"), "shia")).isFalse();
        assertThat(ReligionFilter.allows(List.of("shia"), "sunni")).isFalse();
        assertThat(ReligionFilter.allows(List.of("shia"), null)).isTrue();
        // Generic Muslim profile (both branches) shows to either.
        assertThat(ReligionFilter.allows(List.of("sunni", "shia"), "sunni")).isTrue();
        assertThat(ReligionFilter.allows(List.of("sunni", "shia"), "shia")).isTrue();
        // Another religion never sees them, secular and "other" profiles stay.
        assertThat(ReligionFilter.allows(List.of("shia"), "catholic")).isFalse();
        assertThat(ReligionFilter.allows(List.of("other"), "shia")).isTrue();
        // The "only" marker keeps working per branch.
        assertThat(ReligionFilter.allows(List.of("shia", ReligionFilter.ONLY), "shia")).isTrue();
        assertThat(ReligionFilter.allows(List.of("shia", ReligionFilter.ONLY), "sunni")).isFalse();
        assertThat(ReligionFilter.allows(List.of("shia", ReligionFilter.ONLY), null)).isFalse();
    }

    @Test
    void justMuslimPreferenceAcceptsBothBranches() {
        assertThat(ReligionFilter.normalize("islam")).isEqualTo("islam");
        assertThat(ReligionFilter.allows(List.of("sunni"), "islam")).isTrue();
        assertThat(ReligionFilter.allows(List.of("shia"), "islam")).isTrue();
        assertThat(ReligionFilter.allows(List.of("shia", ReligionFilter.ONLY), "islam")).isTrue();
        assertThat(ReligionFilter.allows(List.of("catholic"), "islam")).isFalse();
        assertThat(ReligionFilter.allows(List.of("judaism", ReligionFilter.ONLY), "islam")).isFalse();
    }

    // ---------- endpoint ----------

    @Test
    void linkWithoutReligionShowsTheGeneralRanking() throws Exception {
        QuizResult none = fetch(null);
        QuizResult unknown = fetch("xyz");

        assertThat(unknown.personalityMatches()).isEqualTo(none.personalityMatches());
        assertThat(unknown.matches()).isEqualTo(none.matches());
        assertThat(unknown.topCountryMatches()).isEqualTo(none.topCountryMatches());
    }

    @Test
    void preferenceHidesProfilesOfOtherReligionsAndKeepsCompatibility() throws Exception {
        QuizResult general = fetch(null);
        for (String religion : ReligionFilter.SELECTABLE) {
            QuizResult filtered = fetch(religion);
            Map<String, List<String>> religions = catalogReligions();

            Stream.of(
                            filtered.personalityMatches().stream().map(m -> "personality:" + m.personalityId()),
                            filtered.matches().stream().map(m -> "ideology:" + m.ideologyId()),
                            filtered.topCountryMatches().stream().map(m -> "country:" + m.countryId()),
                            Stream.of("country:" + filtered.topCountryMatch().countryId(),
                                    "country:" + filtered.topHistoricalCountryMatch().countryId()))
                    .flatMap(Function.identity())
                    .forEach(id -> assertThat(ReligionFilter.allows(religions.get(id), religion))
                            .as("%s nao deveria aparecer com religion=%s", id, religion)
                            .isTrue());

            // A porcentagem nao muda: o filtro so escolhe quem aparece.
            Map<String, Double> before = general.personalityMatches().stream()
                    .collect(Collectors.toMap(PersonalityMatch::personalityId, PersonalityMatch::compatibility));
            filtered.personalityMatches().stream()
                    .filter(m -> before.containsKey(m.personalityId()))
                    .forEach(m -> assertThat(m.compatibility()).isEqualTo(before.get(m.personalityId())));
        }
    }

    @Test
    void christianPreferenceChangesARealRanking() throws Exception {
        QuizResult general = fetch(null);
        QuizResult christian = fetch("catholic");
        Map<String, List<String>> religions = catalogReligions();

        boolean generalHadExcluded = Stream.concat(
                        general.personalityMatches().stream().map(m -> "personality:" + m.personalityId()),
                        Stream.concat(general.matches().stream().map(m -> "ideology:" + m.ideologyId()),
                                general.topCountryMatches().stream().map(m -> "country:" + m.countryId())))
                .anyMatch(id -> !ReligionFilter.allows(religions.get(id), "catholic"));
        assertThat(generalHadExcluded)
                .as("o vetor de teste deveria trazer ao menos um perfil nao cristao no ranking geral")
                .isTrue();
        assertThat(christian.personalityMatches()).hasSize(general.personalityMatches().size());
    }

    private QuizResult fetch(String religion) throws Exception {
        var request = get("/api/results/by-axes").param("v", RELIGIOUS_VECTOR);
        if (religion != null) {
            request = request.param("religion", religion);
        }
        String body = mockMvc.perform(request)
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        return objectMapper.readValue(body, QuizResult.class);
    }

    private Map<String, List<String>> catalogReligions() {
        Map<String, List<String>> all = new java.util.HashMap<>();
        dataService.getPersonalities().forEach(p -> all.put("personality:" + p.id(), p.religions()));
        dataService.getCountries().forEach(c -> all.put("country:" + c.id(), c.religions()));
        dataService.getIdeologies().forEach(i -> all.put("ideology:" + i.id(), i.religions()));
        dataService.getParties().forEach(p -> all.put("party:" + p.id(), p.religions()));
        return all;
    }
}
