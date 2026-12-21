package com.twelveaxes.controller;

import com.twelveaxes.exception.ResourceNotFoundException;
import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.Country;
import com.twelveaxes.model.CountryMatch;
import com.twelveaxes.model.CountryGroup;
import com.twelveaxes.model.CountryScore;
import com.twelveaxes.model.Ideology;
import com.twelveaxes.model.Party;
import com.twelveaxes.model.Personality;
import com.twelveaxes.model.QuizPayload;
import com.twelveaxes.model.QuizResult;
import com.twelveaxes.model.ResultRequest;
import com.twelveaxes.service.AxisOutlierService;
import com.twelveaxes.service.AxisTensionService;
import com.twelveaxes.service.AxisValuesParser;
import com.twelveaxes.service.BoundedCache;
import com.twelveaxes.service.BookRecommendationService;
import com.twelveaxes.service.DimensionMatcherService;
import com.twelveaxes.service.ElectionService;
import com.twelveaxes.service.ConflictService;
import com.twelveaxes.service.CountryMatcherService;
import com.twelveaxes.service.CountryDimensionMatcherService;
import com.twelveaxes.service.IdeologyMatcherService;
import com.twelveaxes.service.PartyMatcherService;
import com.twelveaxes.service.PoliticalValuesService;
import com.twelveaxes.service.PartyDimensionMatcherService;
import com.twelveaxes.service.PersonalityMatcherService;
import com.twelveaxes.service.QuizDataService;
import com.twelveaxes.service.ReligionFilter;
import com.twelveaxes.service.ScoringService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class QuizController {
    // Os resultados sao deterministicos: mesmo vetor, idioma e religiao geram sempre a mesma
    // resposta. O limite mantem a memoria do plano pequeno do Render sob controle.
    private static final int RESULT_CACHE_ENTRIES = 2_000;
    private static final int QUIZ_CACHE_ENTRIES = 16;

    private final BoundedCache<String, QuizResult> resultCache = new BoundedCache<>(RESULT_CACHE_ENTRIES);
    private final BoundedCache<String, QuizPayload> quizCache = new BoundedCache<>(QUIZ_CACHE_ENTRIES);
    private final QuizDataService dataService;
    private final ScoringService scoringService;
    private final IdeologyMatcherService matcherService;
    private final CountryMatcherService countryMatcherService;
    private final CountryDimensionMatcherService countryDimensionMatcherService;
    private final PersonalityMatcherService personalityMatcherService;
    private final PartyMatcherService partyMatcherService;
    private final PartyDimensionMatcherService partyDimensionMatcherService;
    private final AxisOutlierService axisOutlierService;
    private final AxisTensionService axisTensionService;
    private final BookRecommendationService bookRecommendationService;
    private final DimensionMatcherService dimensionMatcherService;
    private final PoliticalValuesService politicalValuesService;
    private final ElectionService electionService;
    private final ConflictService conflictService;

    public QuizController(
            QuizDataService dataService,
            ScoringService scoringService,
            IdeologyMatcherService matcherService,
            CountryMatcherService countryMatcherService,
            CountryDimensionMatcherService countryDimensionMatcherService,
            PersonalityMatcherService personalityMatcherService,
            PartyMatcherService partyMatcherService,
            PartyDimensionMatcherService partyDimensionMatcherService,
            AxisOutlierService axisOutlierService,
            AxisTensionService axisTensionService,
            DimensionMatcherService dimensionMatcherService,
            BookRecommendationService bookRecommendationService,
            PoliticalValuesService politicalValuesService,
            ElectionService electionService,
            ConflictService conflictService
    ) {
        this.dataService = dataService;
        this.scoringService = scoringService;
        this.matcherService = matcherService;
        this.countryMatcherService = countryMatcherService;
        this.countryDimensionMatcherService = countryDimensionMatcherService;
        this.personalityMatcherService = personalityMatcherService;
        this.partyMatcherService = partyMatcherService;
        this.partyDimensionMatcherService = partyDimensionMatcherService;
        this.axisOutlierService = axisOutlierService;
        this.axisTensionService = axisTensionService;
        this.dimensionMatcherService = dimensionMatcherService;
        this.bookRecommendationService = bookRecommendationService;
        this.politicalValuesService = politicalValuesService;
        this.electionService = electionService;
        this.conflictService = conflictService;
    }


    @GetMapping("/api/quiz")
    public QuizPayload quiz(
            @RequestParam(defaultValue = QuizDataService.SHORT_VARIANT) String variant,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang
    ) {
        String key = dataService.normalizeVariant(variant) + "|" + QuizDataService.normalizeLang(lang);
        return quizCache.get(key, () -> dataService.getQuiz(variant, lang));
    }

    // 88,5 aparece como 89% na tela.
    private static final double MIN_REGION_MATCH = 88.5;

    // Os tres paises do card de compartilhamento: atuais e historicos, sem regioes atuais.
    private List<CountryMatch> cardCountries(List<AxisResult> axes, String lang, String religion) {
        var regionIds = dataService.getCountries(QuizDataService.normalizeLang(lang)).stream()
                .filter(country -> country.region() && !country.historical())
                .map(Country::id)
                .collect(java.util.stream.Collectors.toSet());
        return countryMatcherService.findAll(axes, lang, religion).stream()
                .filter(match -> !regionIds.contains(match.countryId()))
                .limit(3)
                .toList();
    }

    // As abas da secao de paises. Regiao historica conta como historica; grupo sem ninguem (filtro de religiao) fica de fora.
    private List<CountryGroup> countryGroups(List<AxisResult> axes, String lang, String religion) {
        var countries = dataService.getCountries(QuizDataService.normalizeLang(lang));
        var regionIds = countries.stream()
                .filter(country -> country.region() && !country.historical())
                .map(Country::id)
                .collect(java.util.stream.Collectors.toSet());
        var ranking = countryMatcherService.findAll(axes, lang, religion);
        var groups = new java.util.ArrayList<CountryGroup>();
        for (String group : List.of("current", "historical", "region")) {
            java.util.function.BiPredicate<String, Boolean> belongs = (id, historical) -> switch (group) {
                case "historical" -> historical;
                case "region" -> regionIds.contains(id);
                default -> !historical && !regionIds.contains(id);
            };
            ranking.stream()
                    .filter(match -> belongs.test(match.countryId(), match.historical()))
                    .findFirst()
                    // A aba de regioes so aparece quando a melhor regiao e muito proxima.
                    .filter(top -> !"region".equals(group) || top.compatibility() >= MIN_REGION_MATCH)
                    .ifPresent(top -> groups.add(new CountryGroup(group, top, countryDimensionMatcherService.findAll(
                            axes, lang, List.of(top.countryId()), religion,
                            country -> belongs.test(country.id(), country.historical())))));
        }
        return groups;
    }

    @PostMapping("/api/results")
    @ResponseStatus(HttpStatus.OK)
    public QuizResult results(
            @Valid @RequestBody ResultRequest request,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang,
            @RequestParam(required = false) String religion,
            @RequestParam(required = false) String region
    ) {
        return buildResult(scoringService.score(request, lang), lang, ReligionFilter.normalize(religion, region));
    }

    // Resultado compartilhável: reconstrói matches a partir do vetor de eixos
    // (12 leftPercents separados por vírgula, na ordem de axes.json).
    // religion é opcional: ausente ou desconhecido = ranking geral, sem filtro.
    @GetMapping("/api/results/by-axes")
    public QuizResult resultsByAxes(
            @RequestParam("v") String values,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang,
            @RequestParam(required = false) String religion,
            @RequestParam(required = false) String region
    ) {
        return buildResult(scoringService.scoreFromLeftPercents(AxisValuesParser.parse(values), lang), lang,
                ReligionFilter.normalize(religion, region));
    }

    // Mapa dos resultados: a compatibilidade com cada pais atual (sem regioes).
    @GetMapping("/api/results/countries-map")
    public List<CountryScore> countriesMap(
            @RequestParam("v") String values,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang,
            @RequestParam(required = false) String religion,
            @RequestParam(required = false) String region
    ) {
        return countryMatcherService.scoreAll(scoringService.scoreFromLeftPercents(AxisValuesParser.parse(values), lang), lang,
                ReligionFilter.normalize(religion, region));
    }

    // Diagrama dos resultados: a inclinacao do usuario a cada um dos espectros politicos.
    @GetMapping("/api/results/spectra")
    public List<com.twelveaxes.model.SpectrumScore> spectra(
            @RequestParam("v") String values,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang,
            @RequestParam(required = false) String religion,
            @RequestParam(required = false) String region
    ) {
        return matcherService.findSpectra(scoringService.scoreFromLeftPercents(AxisValuesParser.parse(values), lang), lang,
                ReligionFilter.normalize(religion, region));
    }

    private QuizResult buildResult(List<AxisResult> axes, String lang, String religion) {
        return resultCache.get(resultKey(axes, lang, religion), () -> computeResult(axes, lang, religion));
    }

    // O resultado depende so dos 12 percentuais (o resto vem do idioma), entao eles formam a chave.
    private static String resultKey(List<AxisResult> axes, String lang, String religion) {
        StringBuilder key = new StringBuilder(lang).append('|').append(religion).append('|').append('|');
        axes.forEach(axis -> key.append(axis.leftPercent()).append(','));
        return key.toString();
    }

    private QuizResult computeResult(List<AxisResult> axes, String lang, String religion) {
        var matches = matcherService.findMatches(axes, lang, religion);
        var personalityMatches = personalityMatcherService.findMatches(axes, lang, religion);
        var topPersonality = personalityMatches.getFirst();
        var contrastPersonality = personalityMatcherService.findContrastMatch(axes, lang, religion);
        // Quem esta no card principal (nas duas abas) nao se repete nas dimensoes.
        var featuredIds = new java.util.HashSet<String>();
        featuredIds.add(topPersonality.personalityId());
        if (contrastPersonality != null) {
            featuredIds.add(contrastPersonality.personalityId());
        }
        // A personalidade mais compativel de cada area e conteudo do Relatorio Completo: aqui so alimenta a escolha dos livros.
        var categoryBestMatches = personalityMatcherService.findBestPerCategory(axes, lang, religion);
        var topCountry = countryMatcherService.findTopMatch(axes, lang, religion);
        var topHistoricalCountry = countryMatcherService.findTopHistoricalMatch(axes, lang, religion);
        var topParty = partyMatcherService.findTopMatch(axes, lang, religion);
        var topParties = partyMatcherService.findTopMatches(axes, lang, religion);
        var topHistoricalParty = partyMatcherService.findTopHistoricalMatch(axes, lang, religion);
        List<String> excludedPartyIds = new java.util.ArrayList<>();
        if (topParty != null) {
            excludedPartyIds.add(topParty.partyId());
        }
        if (topHistoricalParty != null) {
            excludedPartyIds.add(topHistoricalParty.partyId());
        }
        var partyDimensionMatches = partyDimensionMatcherService.findAll(axes, lang, excludedPartyIds, religion);
        return new QuizResult(
                axes,
                matches.getFirst(),
                matches,
                matcherService.findBottomMatch(axes, lang, religion),
                topCountry,
                countryMatcherService.findTopMatchesAny(axes, lang, religion),
                topHistoricalCountry,
                countryDimensionMatcherService.findAll(
                        axes, lang, List.of(topCountry.countryId(), topHistoricalCountry.countryId()), religion),
                countryMatcherService.findBottomMatches(axes, lang, religion),
                countryGroups(axes, lang, religion),
                cardCountries(axes, lang, religion),
                topPersonality,
                contrastPersonality,
                personalityMatches,
                dimensionMatcherService.findAll(axes, lang, featuredIds, religion),
                personalityMatcherService.findBottomMatches(axes, lang, religion),
                axisOutlierService.findMostUnusual(axes, lang),
                axisOutlierService.findMostCommon(axes, lang),
                axisTensionService.findStrongest(axes, lang),
                bookRecommendationService.recommend(personalityMatches, categoryBestMatches, lang),
                topParty,
                topParties,
                topHistoricalParty,
                partyDimensionMatches,
                partyMatcherService.findBottomMatches(axes, lang, religion),
                politicalValuesService.resolve(axes, lang, religion),
                electionService.findActive(axes, lang),
                conflictService.resolve(axes)
        );
    }

    @GetMapping("/api/ideologies")
    public List<Ideology> ideologies(@RequestParam(defaultValue = QuizDataService.LANG_PT) String lang) {
        return dataService.getIdeologies(lang);
    }

    @GetMapping("/api/ideologies/{id}")
    public Ideology ideology(
            @PathVariable String id,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang
    ) {
        return Optional.ofNullable(dataService.getIdeologyById(id, lang))
                .orElseThrow(() -> new ResourceNotFoundException("Ideologia não encontrada"));
    }

    @GetMapping("/api/countries")
    public List<Country> countries(@RequestParam(defaultValue = QuizDataService.LANG_PT) String lang) {
        return dataService.getCountries(lang);
    }

    @GetMapping("/api/countries/{id}")
    public Country country(
            @PathVariable String id,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang
    ) {
        return Optional.ofNullable(dataService.getCountryById(id, lang))
                .orElseThrow(() -> new ResourceNotFoundException("País não encontrado"));
    }

    @GetMapping("/api/parties")
    public List<Party> parties(@RequestParam(defaultValue = QuizDataService.LANG_PT) String lang) {
        return dataService.getParties(lang);
    }

    @GetMapping("/api/parties/{id}")
    public Party party(
            @PathVariable String id,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang
    ) {
        return Optional.ofNullable(dataService.getPartyById(id, lang))
                .orElseThrow(() -> new ResourceNotFoundException("Partido ou organização não encontrado"));
    }

    @GetMapping("/api/personalities")
    public List<Personality> personalities(@RequestParam(defaultValue = QuizDataService.LANG_PT) String lang) {
        return dataService.getPersonalities(lang);
    }

    @GetMapping("/api/personalities/{id}")
    public Personality personality(
            @PathVariable String id,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang
    ) {
        return Optional.ofNullable(dataService.getPersonalityById(id, lang))
                .orElseThrow(() -> new ResourceNotFoundException("Personalidade não encontrada"));
    }
}
