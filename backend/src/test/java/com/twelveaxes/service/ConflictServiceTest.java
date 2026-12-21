package com.twelveaxes.service;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.Collections;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.Test;

class ConflictServiceTest {
    @Test
    void keyAxesWeighThreeTimesMore() {
        var axes = ConflictService.weightedAxes(Set.of("representacao", "economia", "moral"), List.of("representacao"));

        assertEquals(3, Collections.frequency(axes, "representacao"));
        assertEquals(1, Collections.frequency(axes, "economia"));
        assertEquals(1, Collections.frequency(axes, "moral"));
    }
}
