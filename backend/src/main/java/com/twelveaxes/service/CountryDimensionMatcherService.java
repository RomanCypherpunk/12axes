package com.twelveaxes.service;

import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.Country;
import com.twelveaxes.model.CountryDimensionMatch;
import com.twelveaxes.model.CountryMatch;
import com.twelveaxes.model.CountryProfile;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Predicate;
import org.springframework.stereotype.Service;

/**
 * Países e experiências históricas mais próximos em cada dimensão do perfil.
 *
 * A seção não separa países atuais de históricos: em cada dimensão concorrem
 * todos os perfis do catálogo. Os destaques principal atual e histórico são
 * excluídos, pois já aparecem acima na seção de países.
 */
@Service
public class CountryDimensionMatcherService {
    private final QuizDataService dataService;
    private final ProfileMatchScorer profileMatchScorer;

    public CountryDimensionMatcherService(QuizDataService dataService, ProfileMatchScorer profileMatchScorer) {
        this.dataService = dataService;
        this.profileMatchScorer = profileMatchScorer;
    }

    public List<CountryDimensionMatch> findAll(
            List<AxisResult> axisResults,
            String lang,
            List<String> excludeIds) {
        return findAll(axisResults, lang, excludeIds, null);
    }

    public List<CountryDimensionMatch> findAll(
            List<AxisResult> axisResults,
            String lang,
            List<String> excludeIds,
            String religion) {
        return findAll(axisResults, lang, excludeIds, religion, country -> true);
    }

    /** Como o anterior, so entre os paises que {@code pool} aceita (uma aba da secao). */
    public List<CountryDimensionMatch> findAll(
            List<AxisResult> axisResults,
            String lang,
            List<String> excludeIds,
            String religion,
            Predicate<Country> pool) {
        Set<String> excludedIds = new LinkedHashSet<>(excludeIds);
        List<CountryDimensionMatch> matches = new ArrayList<>();

        addIfPresent(matches, excludedIds, DimensionMatcherService.POLITICAL,
                DimensionMatcherService.POLITICAL_AXES, null, axisResults, lang, religion, pool);
        addIfPresent(matches, excludedIds, DimensionMatcherService.SOCIAL,
                DimensionMatcherService.SOCIAL_AXES, null, axisResults, lang, religion, pool);
        addIfPresent(matches, excludedIds, DimensionMatcherService.ECONOMIC,
                DimensionMatcherService.ECONOMIC_AXES, DimensionMatcherService.economicWeights(), axisResults, lang, religion, pool);

        return List.copyOf(matches);
    }

    private void addIfPresent(
            List<CountryDimensionMatch> matches,
            Set<String> excludedIds,
            String dimension,
            List<String> axisIds,
            Map<String, Double> axisWeights,
            List<AxisResult> axisResults,
            String lang,
            String religion,
            Predicate<Country> pool) {
        CountryMatch match = findBestFor(axisIds, axisWeights, axisResults, lang, religion, excludedIds, pool);
        if (match != null) {
            matches.add(new CountryDimensionMatch(dimension, match));
            excludedIds.add(match.countryId());
        }
    }

    private CountryMatch findBestFor(
            List<String> axisIds,
            Map<String, Double> axisWeights,
            List<AxisResult> axisResults,
            String lang,
            String religion,
            Set<String> excludedIds,
            Predicate<Country> pool) {
        List<Scored> scored = rank(axisIds, axisWeights, axisResults, lang, religion, excludedIds, pool);
        if (scored.isEmpty()) {
            return null;
        }
        List<Double> allScores = scored.stream().map(Scored::score).toList();
        Scored best = scored.getFirst();
        return toMatch(best, profileMatchScorer.percentile(best.score(), allScores));
    }

    /** Os {@code limit} mais compativeis de cada dimensao, para o relatorio completo oferecer a troca. */
    public Map<String, List<CountryMatch>> options(List<AxisResult> axisResults, String lang, String religion, int limit, Predicate<Country> pool) {
        Map<String, List<CountryMatch>> options = new java.util.LinkedHashMap<>();
        options.put(DimensionMatcherService.POLITICAL, top(rank(DimensionMatcherService.POLITICAL_AXES, null, axisResults, lang, religion, Set.of(), pool), limit));
        options.put(DimensionMatcherService.SOCIAL, top(rank(DimensionMatcherService.SOCIAL_AXES, null, axisResults, lang, religion, Set.of(), pool), limit));
        options.put(DimensionMatcherService.ECONOMIC, top(rank(DimensionMatcherService.ECONOMIC_AXES, DimensionMatcherService.economicWeights(), axisResults, lang, religion, Set.of(), pool), limit));
        return options;
    }

    private List<CountryMatch> top(List<Scored> scored, int limit) {
        List<Double> allScores = scored.stream().map(Scored::score).toList();
        return scored.stream().limit(limit)
                .map(item -> toMatch(item, profileMatchScorer.percentile(item.score(), allScores)))
                .toList();
    }

    private List<Scored> rank(
            List<String> axisIds,
            Map<String, Double> axisWeights,
            List<AxisResult> axisResults,
            String lang,
            String religion,
            Set<String> excludedIds,
            Predicate<Country> pool) {
        Map<String, Double> userVector = profileMatchScorer.userVectorFor(axisResults);
        List<Country> countries = dataService.getCountries(QuizDataService.normalizeLang(lang)).stream()
                .filter(country -> !excludedIds.contains(country.id()))
                .filter(pool)
                .filter(country -> ReligionFilter.allows(country.religions(), country.regions(), religion))
                .toList();
        Comparator<Scored> order = MatchOrder.by(
                Scored::score,
                scored -> ReligionFilter.sharesReligion(scored.country().religions(), religion),
                scored -> scored.country().name());
        return countries.stream()
                .map(country -> new Scored(
                        country,
                        axisWeights != null
                                ? profileMatchScorer.compatibility(userVector, targetVectorFor(country), axisWeights)
                                : profileMatchScorer.compatibility(userVector, targetVectorFor(country), axisIds)))
                .sorted(order)
                .toList();
    }

    private CountryMatch toMatch(Scored scored, double percentile) {
        Country country = scored.country();
        return new CountryMatch(
                country.id(), country.name(), country.category(), country.description(),
                country.flagPath(), country.flagKind(), country.flagSourceName(),
                country.flagSourceUrl(), country.flagNote(), country.historical(), country.period(),
                round1(scored.score()), percentile, targetVectorFor(country));
    }

    private Map<String, Double> targetVectorFor(Country country) {
        CountryProfile profile = dataService.getCountryProfiles().get(country.id());
        if (profile != null && profile.vector() != null && !profile.vector().isEmpty()) {
            return profile.vector();
        }
        if (country.vector() != null && !country.vector().isEmpty()) {
            return country.vector();
        }
        return profileMatchScorer.neutralVector();
    }

    private double round1(double value) {
        return Math.round(value * 10.0) / 10.0;
    }

    private record Scored(Country country, double score) {
    }
}
