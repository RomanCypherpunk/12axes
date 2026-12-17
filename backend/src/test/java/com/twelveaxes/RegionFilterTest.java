package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.QuizResult;
import com.twelveaxes.service.QuizDataService;
import com.twelveaxes.service.ReligionFilter;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class RegionFilterTest {
    private static final String VECTOR = "88.8,13.8,40,87.5,68.8,41.3,20,25,41.3,11.3,10,82.5";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private QuizDataService dataService;

    // Personalidade e partido sempre tem regiao; ideologia so quando e de um lugar especifico ([] = todos os modos).
    @Test
    void catalogsHaveValidRegions() {
        dataService.getPersonalities(QuizDataService.LANG_PT).forEach(p -> assertThat(p.regions())
                .as("personality %s precisa de regions", p.id()).isNotEmpty()
                .allSatisfy(r -> assertThat(r).isIn(ReligionFilter.ALLOWED_REGIONS)).doesNotHaveDuplicates());
        dataService.getCountries(QuizDataService.LANG_PT).forEach(c -> assertThat(c.regions())
                .as("country %s precisa de regions", c.id()).isNotEmpty()
                .allSatisfy(r -> assertThat(r).isIn(ReligionFilter.ALLOWED_REGIONS)).doesNotHaveDuplicates());
        dataService.getParties().forEach(p -> assertThat(p.regions())
                .as("party %s precisa de regions", p.id()).isNotEmpty()
                .allSatisfy(r -> assertThat(r).isIn(ReligionFilter.ALLOWED_REGIONS)).doesNotHaveDuplicates());
        dataService.getIdeologies(QuizDataService.LANG_PT).forEach(i -> assertThat(i.regions())
                .as("ideology %s precisa do campo regions (use [] se servir para todas)", i.id()).isNotNull()
                .allSatisfy(r -> assertThat(r).isIn(ReligionFilter.ALLOWED_REGIONS)).doesNotHaveDuplicates());
    }

    @Test
    void regionFilterRules() {
        String latam = ReligionFilter.normalize(null, "latam");
        assertThat(ReligionFilter.normalize(null, "global")).isNull();
        assertThat(ReligionFilter.normalize("catholic", "xyz")).isEqualTo("catholic");
        assertThat(ReligionFilter.allows(List.of(), List.of("latam"), latam)).isTrue();
        assertThat(ReligionFilter.allows(List.of(), List.of("europe"), latam)).isFalse();
        assertThat(ReligionFilter.allows(List.of(), List.of("global"), latam)).isFalse();
        assertThat(ReligionFilter.allows(List.of(), List.of(), latam)).isTrue();
        assertThat(ReligionFilter.allows(List.of(), List.of("global"), null)).isTrue();
        // Religiao e regiao combinadas.
        String both = ReligionFilter.normalize("judaism", "asia");
        assertThat(ReligionFilter.allows(List.of("judaism", "only"), List.of("asia"), both)).isTrue();
        assertThat(ReligionFilter.allows(List.of("judaism", "only"), List.of("asia"), latam)).isFalse();
        assertThat(ReligionFilter.allows(List.of("catholic"), List.of("asia"), both)).isFalse();
        assertThat(ReligionFilter.sharesReligion(List.of("judaism"), both)).isTrue();
    }

    @Test
    void regionalResultsOnlyShowProfilesOfTheRegion() throws Exception {
        Map<String, List<String>> regions = new HashMap<>();
        dataService.getPersonalities(QuizDataService.LANG_PT).forEach(p -> regions.put("personality:" + p.id(), p.regions()));
        dataService.getIdeologies(QuizDataService.LANG_PT).forEach(i -> regions.put("ideology:" + i.id(), i.regions()));
        dataService.getParties().forEach(p -> regions.put("party:" + p.id(), p.regions()));
        dataService.getCountries(QuizDataService.LANG_PT).forEach(c -> regions.put("country:" + c.id(), c.regions()));
        for (String region : ReligionFilter.REGIONS) {
            QuizResult filtered = fetch(region);
            String pref = ReligionFilter.normalize(null, region);
            Stream.of(
                            filtered.personalityMatches().stream().map(m -> "personality:" + m.personalityId()),
                            filtered.matches().stream().map(m -> "ideology:" + m.ideologyId()),
                            filtered.topPartyMatches().stream().map(m -> "party:" + m.partyId()),
                            filtered.topCountryMatches().stream().map(m -> "country:" + m.countryId()),
                            filtered.countryGroups().stream().map(g -> "country:" + g.top().countryId()),
                            java.util.stream.Stream.of("country:" + filtered.topCountryMatch().countryId(),
                                    "country:" + filtered.topHistoricalCountryMatch().countryId()))
                    .flatMap(Function.identity())
                    .forEach(id -> assertThat(ReligionFilter.regionAllows(regions.get(id), pref))
                            .as("%s nao deveria aparecer com region=%s", id, region).isTrue());
            assertThat(filtered.personalityMatches()).isNotEmpty();
            assertThat(filtered.topCountryMatches()).isNotEmpty();
        }
    }

    private QuizResult fetch(String region) throws Exception {
        var request = get("/api/results/by-axes").param("v", VECTOR);
        if (region != null) {
            request = request.param("region", region);
        }
        String body = mockMvc.perform(request)
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString(StandardCharsets.UTF_8);
        return objectMapper.readValue(body, QuizResult.class);
    }
}
