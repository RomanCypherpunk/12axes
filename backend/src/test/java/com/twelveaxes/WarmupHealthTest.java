package com.twelveaxes;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.controller.HealthController;
import com.twelveaxes.controller.QuizController;
import com.twelveaxes.controller.Warmup;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class WarmupHealthTest {
    @Autowired
    private QuizController quiz;

    @Autowired
    private ObjectMapper mapper;

    @Test
    void healthOnlyTurnsOkAfterWarmup() {
        Warmup warmup = new Warmup(quiz, mapper, 4, 30);
        HealthController health = new HealthController(warmup);

        assertEquals(503, health.health().getStatusCode().value());
        warmup.run(null);

        assertEquals(200, health.health().getStatusCode().value());
    }

    @Test
    void aFailingWarmupDoesNotKeepTheServiceDown() {
        // Sem controller, a primeira iteracao lanca: o servico precisa ficar saudavel mesmo assim.
        Warmup warmup = new Warmup(null, mapper, 3, 30);

        warmup.run(null);

        assertEquals(200, new HealthController(warmup).health().getStatusCode().value());
    }
}
