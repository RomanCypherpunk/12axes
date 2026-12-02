package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
class CountryMapTest {
    @Autowired
    private MockMvc mvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void listsEveryCurrentCountryWithItsCompatibility() throws Exception {
        String body = mvc.perform(get("/api/results/countries-map").param("v", "50,50,50,50,50,50,50,50,50,50,50,50"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();

        List<String> ids = new ArrayList<>();
        for (JsonNode country : objectMapper.readTree(body)) {
            ids.add(country.get("countryId").asText());
            assertThat(country.get("compatibility").asDouble()).isBetween(0.0, 100.0);
            assertThat(country.get("name").asText()).isNotBlank();
            assertThat(country.get("category").asText()).isNotBlank();
            assertThat(country.get("flagPath").asText()).startsWith("/countries/flags/");
        }
        // Inclusive os exclusivos de uma religiao, que os rankings escondem de quem nao a escolheu.
        assertThat(ids).contains("india", "paquistao", "afeganistao", "vaticano");
        // Sem religiao escolhida, todos entram no top.
        for (JsonNode country : objectMapper.readTree(body)) {
            assertThat(country.get("inTop").asBoolean()).isTrue();
        }
        // So paises atuais: sem experiencias historicas nem regioes.
        assertThat(ids).contains("brasil", "estados-unidos", "argentina")
                .doesNotContain("uniao-sovietica-urss");
        // Subregioes vem na lista, marcadas, com o pais a que pertencem.
        JsonNode sicily = null;
        for (JsonNode country : objectMapper.readTree(body)) {
            if (country.get("countryId").asText().equals("sicilia")) {
                sicily = country;
            }
        }
        assertThat(sicily).isNotNull();
        assertThat(sicily.get("region").asBoolean()).isTrue();
        assertThat(sicily.get("parentId").asText()).isEqualTo("italia");
    }

    @Test
    void religionKeepsEveryCountryOnTheMapButOutOfTheTop() throws Exception {
        String body = mvc.perform(get("/api/results/countries-map")
                        .param("v", "50,50,50,50,50,50,50,50,50,50,50,50")
                        .param("religion", "catholic"))
                .andExpect(status().isOk())
                .andReturn().getResponse().getContentAsString();

        Map<String, Boolean> inTop = new HashMap<>();
        objectMapper.readTree(body).forEach(country -> inTop.put(country.get("countryId").asText(), country.get("inTop").asBoolean()));
        // Paises de outra religiao continuam na lista (o mapa os pinta), mas nao disputam o top.
        assertThat(inTop).containsEntry("iemen", false).containsEntry("somalia", false);
        assertThat(inTop).containsEntry("estados-unidos", true).containsEntry("el-salvador", true);
    }
}
