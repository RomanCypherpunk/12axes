package com.twelveaxes.controller;

import com.twelveaxes.model.ArchetypeOptionsRequest;
import com.twelveaxes.model.ArchetypeQuestion;
import com.twelveaxes.service.ArchetypeOptionsService;
import com.twelveaxes.service.QuizDataService;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class ArchetypeController {
    private final ArchetypeOptionsService archetypeOptionsService;

    public ArchetypeController(ArchetypeOptionsService archetypeOptionsService) {
        this.archetypeOptionsService = archetypeOptionsService;
    }

    // Perguntas de arquétipo do fim do quiz, com as alternativas do campo político de quem respondeu.
    @PostMapping("/api/archetype-options")
    public List<ArchetypeQuestion.View> options(
            @Valid @RequestBody ArchetypeOptionsRequest request,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang
    ) {
        return archetypeOptionsService.optionsFor(request, lang);
    }
}
