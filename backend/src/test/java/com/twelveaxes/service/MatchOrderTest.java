package com.twelveaxes.service;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;

class MatchOrderTest {
    private record Profile(String name, List<String> religions, double score) {
    }

    private List<String> sorted(String preference, Profile... profiles) {
        return Stream.of(profiles)
                .sorted(MatchOrder.by(
                        Profile::score,
                        profile -> ReligionFilter.sharesReligion(profile.religions(), preference),
                        Profile::name))
                .map(Profile::name)
                .toList();
    }

    @Test
    void sameShownPercentPrefersTheChosenReligion() {
        // Os dois aparecem como 95%; o catolico ganha mesmo com a nota exata menor.
        assertThat(sorted("catholic",
                new Profile("Ming", List.of("other"), 95.4),
                new Profile("Imperio Romano", List.of("catholic"), 94.6)))
                .containsExactly("Imperio Romano", "Ming");
    }

    @Test
    void higherShownPercentBeatsReligion() {
        assertThat(sorted("catholic",
                new Profile("Catolico", List.of("catholic"), 94.4),
                new Profile("Outro", List.of("other"), 95.0)))
                .containsExactly("Outro", "Catolico");
    }

    @Test
    void withoutPreferenceTheTieFallsBackToExactScoreThenName() {
        assertThat(sorted(null,
                new Profile("B", List.of("catholic"), 90.0),
                new Profile("A", List.of(), 90.0),
                new Profile("C", List.of("other"), 90.3)))
                .containsExactly("C", "A", "B");
    }

    @Test
    void profileWithoutReligionNeverCountsAsTheSameReligion() {
        assertThat(ReligionFilter.sharesReligion(List.of(), "catholic")).isFalse();
        assertThat(ReligionFilter.sharesReligion(List.of("catholic"), null)).isFalse();
        assertThat(ReligionFilter.sharesReligion(List.of("protestant"), "christianity")).isTrue();
        assertThat(ReligionFilter.sharesReligion(List.of("sunni"), "catholic,sunni")).isTrue();
    }

    @Test
    void personalitiesTieBreakByReligionThenCategoryThenRegion() {
        record Person(String name, String category, List<String> religions, List<String> regions) {
        }
        String preference = "catholic@latam";
        List<String> order = Stream.of(
                        new Person("Economista da regiao e da religiao", "economista", List.of("catholic"), List.of("latam")),
                        new Person("Politico so da religiao", "politico", List.of("catholic"), List.of("europe")),
                        new Person("Politico so da regiao", "politico", List.of("protestant"), List.of("latam")),
                        new Person("Politico dos dois", "politico", List.of("catholic"), List.of("latam")))
                .sorted(MatchOrder.by(
                        person -> 90.0,
                        Person::category,
                        person -> ReligionFilter.sharesRegion(person.regions(), preference),
                        person -> ReligionFilter.sharesReligion(person.religions(), preference),
                        Person::name))
                .map(Person::name)
                .toList();
        assertThat(order).containsExactly(
                "Politico dos dois", "Politico so da religiao", "Economista da regiao e da religiao", "Politico so da regiao");
    }
}
