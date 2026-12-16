package com.twelveaxes.controller;

import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    private final Warmup warmup;

    public HealthController(Warmup warmup) {
        this.warmup = warmup;
    }

    // 503 enquanto aquece: o Render so manda trafego para a instancia depois do primeiro 200.
    @GetMapping("/api/health")
    public ResponseEntity<Map<String, String>> health() {
        return warmup.isDone()
                ? ResponseEntity.ok(Map.of("status", "ok"))
                : ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).body(Map.of("status", "warming"));
    }
}
