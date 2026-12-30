package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.Test;

/** Ligacoes com o pais: personalidade -> countryId; pais historico ou regiao -> currentCountryId (pais atual). */
class CountryLinksTest {
    // Sem pais no catalogo (Liberia) ou pessoa anonima.
    private static final Set<String> WITHOUT_COUNTRY = Set.of("george-weah", "satoshi-nakamoto");

    @Test
    void everyPersonalityPointsToAnExistingCountry() throws IOException {
        Set<String> countries = new HashSet<>();
        read("countries.json").forEach(country -> countries.add(country.get("id").asText()));

        List<String> broken = new ArrayList<>();
        for (JsonNode person : read("personalities.json")) {
            String id = person.get("id").asText();
            JsonNode countryId = person.get("countryId");
            if (countryId == null ? !WITHOUT_COUNTRY.contains(id) : !countries.contains(countryId.asText())) {
                broken.add(id);
            }
        }
        assertThat(broken).isEmpty();
    }

    @Test
    void everyHistoricalCountryAndRegionPointsToACurrentCountry() throws IOException {
        JsonNode countries = read("countries.json");
        Set<String> current = new HashSet<>();
        countries.forEach(country -> {
            if (!country.path("historical").asBoolean() && !country.path("region").asBoolean()) {
                current.add(country.get("id").asText());
            }
        });

        List<String> broken = new ArrayList<>();
        countries.forEach(country -> {
            String id = country.get("id").asText();
            JsonNode target = country.get("currentCountryId");
            boolean ok = current.contains(id) ? target == null : target != null && current.contains(target.asText());
            if (!ok) {
                broken.add(id);
            }
        });
        assertThat(broken).isEmpty();
    }

    @Test
    void declaredIdeologyCountriesExist() throws IOException {
        Set<String> countries = new HashSet<>();
        read("countries.json").forEach(country -> countries.add(country.get("id").asText()));
        read("ideologies.json").forEach(ideology -> {
            if (ideology.has("countryId")) {
                assertThat(countries).as(ideology.get("id").asText()).contains(ideology.get("countryId").asText());
            }
        });
    }

    // Os overlays sobrepoem o PT na wiki: um campo de ligacao neles vale por cima do original.
    @Test
    void translationsDoNotCarryLinkFields() throws IOException {
        for (String lang : List.of("en", "es", "de", "it", "ru", "fr", "zh", "hi", "ja")) {
            for (String file : List.of("ideologies.json", "personalities.json", "countries.json")) {
                read("i18n/" + lang + "/" + file).forEach(item -> assertThat(
                        item.has("countryId") || item.has("personalityId") || item.has("currentCountryId"))
                        .as("%s/%s: %s", lang, file, item.get("id").asText())
                        .isFalse());
            }
        }
    }

    private JsonNode read(String file) throws IOException {
        try (InputStream input = getClass().getResourceAsStream("/data/" + file)) {
            return new ObjectMapper().readTree(input);
        }
    }
}
