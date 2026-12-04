package com.twelveaxes.service;

import com.twelveaxes.model.ArchetypeOptionsRequest;
import com.twelveaxes.model.ArchetypeQuestion;
import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.IdeologyMatch;
import com.twelveaxes.model.ResultRequest;
import java.util.List;
import java.util.Map;
import org.springframework.stereotype.Service;

/**
 * Perguntas de arquétipo de cada usuário: com as respostas que ele já deu (sem arquétipo e sem filtro de religião), as 10
 * ideologias mais compatíveis definem quantas alternativas de cada espectro aparecem em cada pergunta.
 */
@Service
public class ArchetypeOptionsService {
    static final int TOP_IDEOLOGIES = 10;

    private final QuizDataService dataService;
    private final ScoringService scoringService;
    private final IdeologyMatcherService ideologyMatcher;
    private final ProfileMatchScorer profileMatchScorer;

    public ArchetypeOptionsService(QuizDataService dataService, ScoringService scoringService,
                                   IdeologyMatcherService ideologyMatcher, ProfileMatchScorer profileMatchScorer) {
        this.dataService = dataService;
        this.scoringService = scoringService;
        this.ideologyMatcher = ideologyMatcher;
        this.profileMatchScorer = profileMatchScorer;
    }

    public List<ArchetypeQuestion.View> optionsFor(ArchetypeOptionsRequest request, String lang) {
        List<AxisResult> axes = scoringService.score(new ResultRequest(request.answers(), request.variant(), null),
                QuizDataService.LANG_PT);
        // A categoria vem em PT, com os mesmos nomes dos espectros do banco.
        List<String> topSpectra = ideologyMatcher.findAll(axes, QuizDataService.LANG_PT, null).stream()
                .limit(TOP_IDEOLOGIES)
                .map(IdeologyMatch::category)
                .filter(QuizDataService.ARCHETYPE_SPECTRA::contains)
                .toList();
        Map<String, Integer> slots = ArchetypeOptionSelector.allocate(topSpectra);
        Map<String, Double> userVector = profileMatchScorer.userVectorFor(axes);
        String normalizedLang = QuizDataService.normalizeLang(lang);
        return dataService.getArchetypeQuestions().stream()
                .map(question -> question.view(normalizedLang, ArchetypeOptionSelector.pick(question, slots, userVector)))
                .toList();
    }
}
