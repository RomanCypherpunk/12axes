package com.twelveaxes.service;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;

class PersonalityOrderTest {
    private record Person(String name, String category, double score) {
    }

    private List<String> sorted(Person... people) {
        return Stream.of(people)
                .sorted(PersonalityOrder.by(Person::score, Person::category, Person::name))
                .map(Person::name)
                .toList();
    }

    @Test
    void sameShownPercentIsBrokenByCategory() {
        assertThat(sorted(
                new Person("Peter Thiel", "empresario", 97.4),
                new Person("Paulo Kogos", "ativista", 97.2),
                new Person("Mussolini", "politico", 96.5)))
                .containsExactly("Mussolini", "Peter Thiel", "Paulo Kogos");
    }

    @Test
    void higherShownPercentBeatsCategory() {
        assertThat(sorted(
                new Person("Politico", "politico", 96.4),
                new Person("Ativista", "ativista", 97.0)))
                .containsExactly("Ativista", "Politico");
    }

    @Test
    void sameCategoryFallsBackToExactScoreThenName() {
        assertThat(sorted(
                new Person("B", "filosofo", 90.0),
                new Person("A", "filosofo", 90.0),
                new Person("C", "filosofo", 90.3)))
                .containsExactly("C", "A", "B");
    }
}
