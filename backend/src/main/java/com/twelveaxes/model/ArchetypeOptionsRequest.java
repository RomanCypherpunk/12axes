package com.twelveaxes.model;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotEmpty;
import java.util.List;

/** Respostas do quiz (sem o arquétipo) para escolher as alternativas de arquétipo do usuário. */
public record ArchetypeOptionsRequest(
        @NotEmpty List<@Valid SubmittedAnswer> answers,
        String variant
) {
}
