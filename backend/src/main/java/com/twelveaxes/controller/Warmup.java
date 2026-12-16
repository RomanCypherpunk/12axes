package com.twelveaxes.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.Random;
import java.util.stream.Collectors;
import java.util.stream.IntStream;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;

/**
 * Calcula resultados de vetores aleatorios antes de o servico se declarar saudavel. Uma JVM recem-iniciada
 * ainda interpreta o codigo e, com meio CPU, o trafego real chegando nesse estado travava o processo e o
 * health check, o que fazia o Render reiniciar em ciclo.
 */
@Component
public class Warmup implements ApplicationRunner {
    private static final Logger LOG = LoggerFactory.getLogger(Warmup.class);
    private static final String[] LANGS = {"pt", "en"};

    private final QuizController quiz;
    private final ObjectMapper mapper;
    private final int iterations;
    private final long maxMillis;
    private volatile boolean done;

    public Warmup(
            QuizController quiz,
            ObjectMapper mapper,
            @Value("${app.warmup.iterations:150}") int iterations,
            @Value("${app.warmup.max-seconds:30}") int maxSeconds
    ) {
        this.quiz = quiz;
        this.mapper = mapper;
        this.iterations = iterations;
        this.maxMillis = maxSeconds * 1000L;
    }

    public boolean isDone() {
        return done;
    }

    @Override
    public void run(ApplicationArguments args) {
        long start = System.currentTimeMillis();
        Random random = new Random(12);
        int count = 0;
        try {
            while (count < iterations && System.currentTimeMillis() - start < maxMillis) {
                String lang = LANGS[count % LANGS.length];
                String vector = IntStream.range(0, 12)
                        .mapToObj(axis -> String.valueOf(random.nextInt(101)))
                        .collect(Collectors.joining(","));
                // Serializa tambem: gerar o JSON faz parte do custo de cada resposta.
                mapper.writeValueAsBytes(quiz.resultsByAxes(vector, lang, null, null));
                mapper.writeValueAsBytes(quiz.countriesMap(vector, lang, null, null));
                mapper.writeValueAsBytes(quiz.spectra(vector, lang, null, null));
                count++;
            }
        } catch (Exception e) {
            // Aquecer e so otimizacao: uma falha aqui nao pode deixar o servico fora do ar.
            LOG.warn("WARMUP_FAILED apos {} iteracoes", count, e);
        } finally {
            done = true;
            LOG.info("WARMUP {} iteracoes em {} ms", count, System.currentTimeMillis() - start);
        }
    }
}
