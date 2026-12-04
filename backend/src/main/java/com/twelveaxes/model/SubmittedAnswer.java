package com.twelveaxes.model;

import jakarta.validation.constraints.NotBlank;

/**
 * Resposta a uma pergunta: uma das cinco opções ({@code answer}) ou, na barra deslizante, um valor preciso de
 * concordância de 0 (discordo totalmente) a 100 (concordo totalmente) em {@code value}. Exatamente um dos dois.
 */
public record SubmittedAnswer(
        @NotBlank String questionId,
        AnswerValue answer,
        Double value
) {
    public SubmittedAnswer {
        if ((answer == null) == (value == null)) {
            throw new IllegalArgumentException("Envie 'answer' ou 'value', e apenas um dos dois.");
        }
        if (value != null && (!Double.isFinite(value) || value < 0.0 || value > 100.0)) {
            throw new IllegalArgumentException("'value' deve estar entre 0 e 100.");
        }
    }

    public SubmittedAnswer(String questionId, AnswerValue answer) {
        this(questionId, answer, null);
    }

    public static SubmittedAnswer precise(String questionId, double value) {
        return new SubmittedAnswer(questionId, null, value);
    }

    /** Concordância de 0 a 1, pela opção ou pelo valor preciso. */
    public double agreement() {
        return value != null ? value / 100.0 : answer.scoreTowardAgreement();
    }

    /** A opção de cinco níveis mais próxima da resposta (a própria, quando veio por opção). */
    public AnswerValue nearestAnswer() {
        if (answer != null) {
            return answer;
        }
        AnswerValue nearest = AnswerValue.NEUTRAL;
        double best = Double.MAX_VALUE;
        for (AnswerValue candidate : AnswerValue.values()) {
            double distance = Math.abs(candidate.scoreTowardAgreement() - agreement());
            if (distance < best) {
                best = distance;
                nearest = candidate;
            }
        }
        return nearest;
    }
}
