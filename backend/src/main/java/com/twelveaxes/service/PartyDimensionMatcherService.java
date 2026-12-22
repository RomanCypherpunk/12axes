package com.twelveaxes.service;

import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.Party;
import com.twelveaxes.model.PartyDimensionMatch;
import com.twelveaxes.model.PartyMatch;
import com.twelveaxes.model.PartyProfile;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import org.springframework.stereotype.Service;

/**
 * Partidos, movimentos e organizações mais compatíveis em cada dimensão do perfil
 * (política, social e econômica).
 */
@Service
public class PartyDimensionMatcherService {
    private final QuizDataService dataService;
    private final ProfileMatchScorer profileMatchScorer;

    public PartyDimensionMatcherService(QuizDataService dataService, ProfileMatchScorer profileMatchScorer) {
        this.dataService = dataService;
        this.profileMatchScorer = profileMatchScorer;
    }

    public List<PartyDimensionMatch> findAll(
            List<AxisResult> axisResults,
            String lang,
            List<String> excludeIds) {
        return findAll(axisResults, lang, excludeIds, null);
    }

    public List<PartyDimensionMatch> findAll(
            List<AxisResult> axisResults,
            String lang,
            List<String> excludeIds,
            String religion) {
        Set<String> excludedIds = new LinkedHashSet<>(excludeIds);
        List<PartyDimensionMatch> matches = new ArrayList<>();

        addIfPresent(matches, excludedIds, DimensionMatcherService.POLITICAL,
                DimensionMatcherService.POLITICAL_AXES, null, axisResults, lang, religion);
        addIfPresent(matches, excludedIds, DimensionMatcherService.SOCIAL,
                DimensionMatcherService.SOCIAL_AXES, null, axisResults, lang, religion);
        addIfPresent(matches, excludedIds, DimensionMatcherService.ECONOMIC,
                DimensionMatcherService.ECONOMIC_AXES, DimensionMatcherService.economicWeights(), axisResults, lang, religion);

        return List.copyOf(matches);
    }

    private void addIfPresent(
            List<PartyDimensionMatch> matches,
            Set<String> excludedIds,
            String dimension,
            List<String> axisIds,
            Map<String, Double> axisWeights,
            List<AxisResult> axisResults,
            String lang,
            String religion) {
        PartyMatch match = findBestFor(axisIds, axisWeights, axisResults, lang, religion, excludedIds);
        if (match != null) {
            matches.add(new PartyDimensionMatch(dimension, match));
            excludedIds.add(match.partyId());
        }
    }

    private PartyMatch findBestFor(
            List<String> axisIds,
            Map<String, Double> axisWeights,
            List<AxisResult> axisResults,
            String lang,
            String religion,
            Set<String> excludedIds) {
        List<Scored> scored = rank(axisIds, axisWeights, axisResults, lang, religion, excludedIds);
        if (scored.isEmpty()) {
            return null;
        }
        List<Double> allScores = scored.stream().map(Scored::score).toList();
        Scored best = scored.getFirst();
        return toMatch(best, profileMatchScorer.percentile(best.score(), allScores));
    }

    /** Os {@code limit} mais compativeis de cada dimensao, para o relatorio completo oferecer a troca. */
    public Map<String, List<PartyMatch>> options(List<AxisResult> axisResults, String lang, String religion, int limit) {
        Map<String, List<PartyMatch>> options = new java.util.LinkedHashMap<>();
        options.put(DimensionMatcherService.POLITICAL, top(rank(DimensionMatcherService.POLITICAL_AXES, null, axisResults, lang, religion, Set.of()), limit));
        options.put(DimensionMatcherService.SOCIAL, top(rank(DimensionMatcherService.SOCIAL_AXES, null, axisResults, lang, religion, Set.of()), limit));
        options.put(DimensionMatcherService.ECONOMIC, top(rank(DimensionMatcherService.ECONOMIC_AXES, DimensionMatcherService.economicWeights(), axisResults, lang, religion, Set.of()), limit));
        return options;
    }

    private List<PartyMatch> top(List<Scored> scored, int limit) {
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
            Set<String> excludedIds) {
        Map<String, Double> userVector = profileMatchScorer.userVectorFor(axisResults);
        List<Party> parties = dataService.getParties(QuizDataService.normalizeLang(lang)).stream()
                .filter(party -> !excludedIds.contains(party.id()))
                .filter(party -> ReligionFilter.allows(party.religions(), party.regions(), religion))
                .toList();
        Comparator<Scored> order = MatchOrder.by(
                Scored::score,
                scored -> ReligionFilter.sharesReligion(scored.party().religions(), religion),
                scored -> scored.party().name());
        return parties.stream()
                .map(party -> new Scored(
                        party,
                        axisWeights != null
                                ? profileMatchScorer.compatibility(userVector, targetVectorFor(party), axisWeights)
                                : profileMatchScorer.compatibility(userVector, targetVectorFor(party), axisIds)))
                .sorted(order)
                .toList();
    }

    private PartyMatch toMatch(Scored scored, double percentile) {
        Party party = scored.party();
        return new PartyMatch(
                party.id(),
                party.name(),
                party.category(),
                party.description(),
                party.logoPath(),
                party.logoSourceName(),
                party.logoSourceUrl(),
                party.logoNote(),
                party.countryId(),
                party.countryName(),
                party.countryFlagPath(),
                party.historical(),
                party.period(),
                round1(scored.score()),
                percentile,
                targetVectorFor(party)
        );
    }

    private Map<String, Double> targetVectorFor(Party party) {
        PartyProfile profile = dataService.getPartyProfiles().get(party.id());
        if (profile != null && profile.vector() != null && !profile.vector().isEmpty()) {
            return profile.vector();
        }
        return profileMatchScorer.neutralVector();
    }

    private double round1(double value) {
        return Math.round(value * 10.0) / 10.0;
    }

    private record Scored(Party party, double score) {
    }
}

