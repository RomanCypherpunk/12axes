package com.twelveaxes.service;

import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.Ideology;
import com.twelveaxes.model.IdeologyMatch;
import com.twelveaxes.model.IdeologyProfile;
import com.twelveaxes.model.PersonalityProfile;
import com.twelveaxes.model.SpectrumScore;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.springframework.stereotype.Service;

@Service
public class IdeologyMatcherService {
    private static final int TOP_MATCHES = 5;
    private static final int SPECTRUM_TOP = 3;
    private final QuizDataService dataService;
    private final ProfileMatchScorer profileMatchScorer;
    private final RequestMemo<List<Object>, List<IdeologyCandidate>> rankingMemo = new RequestMemo<>();

    // Mediana de cada espectro (chave: categoria em PT). So depende do catalogo, entao e calculada uma vez.
    private volatile Map<String, Map<String, Double>> spectrumMedians;

    public IdeologyMatcherService(QuizDataService dataService, ProfileMatchScorer profileMatchScorer) {
        this.dataService = dataService;
        this.profileMatchScorer = profileMatchScorer;
    }

    public List<IdeologyMatch> findMatches(List<AxisResult> axisResults) {
        return findMatches(axisResults, QuizDataService.LANG_PT);
    }

    public List<IdeologyMatch> findMatches(List<AxisResult> axisResults, String lang) {
        return findRankedMatches(axisResults, lang, null);
    }

    public List<IdeologyMatch> findMatches(List<AxisResult> axisResults, String lang, String religion) {
        return findRankedMatches(axisResults, lang, religion);
    }

    public IdeologyMatch findBottomMatch(List<AxisResult> axisResults, String lang) {
        return findBottomMatch(axisResults, lang, null);
    }

    // A ideologia mais distante do usuario no catalogo inteiro.
    public IdeologyMatch findBottomMatch(List<AxisResult> axisResults, String lang, String religion) {
        Map<String, Double> userVector = profileMatchScorer.userVectorFor(axisResults);
        String normalizedLang = QuizDataService.normalizeLang(lang);
        List<IdeologyCandidate> ranking = rankCandidates(userVector, normalizedLang, religion);
        if (ranking.isEmpty()) {
            throw new IllegalStateException("Nenhuma ideologia disponivel para matching");
        }
        return toMatch(ranking.getLast(), normalizedLang);
    }

    // Ranking completo do catalogo (respeita a preferencia religiosa), do mais ao menos compativel.
    public List<IdeologyMatch> findAll(List<AxisResult> axisResults, String lang, String religion) {
        Map<String, Double> userVector = profileMatchScorer.userVectorFor(axisResults);
        String normalizedLang = QuizDataService.normalizeLang(lang);
        return rankCandidates(userVector, normalizedLang, religion).stream()
                .map(candidate -> toMatch(candidate, normalizedLang))
                .toList();
    }

    // Um valor por espectro (categoria): a media de tres compatibilidades do usuario, com o perfil mediano do espectro,
    // com o perfil mediano das tres ideologias dele mais compativeis e com a mais compativel.
    public List<SpectrumScore> findSpectra(List<AxisResult> axisResults, String lang, String religion) {
        Map<String, Double> userVector = profileMatchScorer.userVectorFor(axisResults);
        String normalizedLang = QuizDataService.normalizeLang(lang);
        Map<String, String> ptCategories = ptCategories();
        Map<String, Map<String, Double>> medians = spectrumMedians();
        // O ranking ja vem do mais ao menos compativel: os primeiros de cada categoria sao os mais proximos.
        Map<String, List<IdeologyCandidate>> topByCategory = new LinkedHashMap<>();
        rankCandidates(userVector, normalizedLang, religion).forEach(candidate -> {
            List<IdeologyCandidate> top = topByCategory.computeIfAbsent(candidate.ideology().category(), ignored -> new ArrayList<>());
            if (top.size() < SPECTRUM_TOP) {
                top.add(candidate);
            }
        });
        return topByCategory.entrySet().stream()
                .map(entry -> {
                    List<IdeologyCandidate> top = entry.getValue();
                    Ideology closest = top.getFirst().ideology();
                    double spectrum = profileMatchScorer.compatibility(userVector, medians.get(ptCategories.get(closest.id())));
                    double topMedian = profileMatchScorer.compatibility(userVector,
                            medianOf(top.stream().map(IdeologyCandidate::targetVector).toList()));
                    double compatibility = (spectrum + topMedian + top.getFirst().compatibility()) / 3.0;
                    return new SpectrumScore(entry.getKey(), Math.round(compatibility * 10.0) / 10.0, closest.id(), closest.name());
                })
                .sorted(Comparator.comparingDouble(SpectrumScore::compatibility).reversed()
                        .thenComparing(SpectrumScore::category))
                .toList();
    }

    private Map<String, String> ptCategories() {
        Map<String, String> categories = new LinkedHashMap<>();
        dataService.getIdeologies(QuizDataService.LANG_PT)
                .forEach(ideology -> categories.put(ideology.id(), ideology.category()));
        return categories;
    }

    // Entram na mediana as ideologias da categoria e as personalidades cuja ideologia mais proxima e dessa categoria.
    private Map<String, Map<String, Double>> spectrumMedians() {
        Map<String, Map<String, Double>> cached = spectrumMedians;
        if (cached != null) {
            return cached;
        }
        List<Ideology> ideologies = dataService.getIdeologies(QuizDataService.LANG_PT);
        Map<String, List<Map<String, Double>>> members = new LinkedHashMap<>();
        ideologies.forEach(ideology -> members
                .computeIfAbsent(ideology.category(), ignored -> new ArrayList<>())
                .add(targetVectorFor(ideology)));
        dataService.getPersonalityProfiles().values().stream()
                .map(PersonalityProfile::vector)
                .filter(vector -> vector != null && !vector.isEmpty())
                .forEach(vector -> {
                    Ideology nearest = ideologies.stream()
                            .max(Comparator.comparingDouble((Ideology ideology) ->
                                    profileMatchScorer.compatibility(vector, targetVectorFor(ideology))))
                            .orElseThrow();
                    members.get(nearest.category()).add(vector);
                });
        Map<String, Map<String, Double>> medians = new LinkedHashMap<>();
        members.forEach((category, vectors) -> medians.put(category, medianOf(vectors)));
        spectrumMedians = medians;
        return medians;
    }

    // Mediana eixo a eixo (eixo ausente num perfil conta como 50).
    private Map<String, Double> medianOf(List<Map<String, Double>> vectors) {
        Map<String, Double> median = new LinkedHashMap<>();
        profileMatchScorer.neutralVector().keySet().forEach(axis -> {
            double[] values = vectors.stream().mapToDouble(vector -> vector.getOrDefault(axis, 50.0)).sorted().toArray();
            int middle = values.length / 2;
            median.put(axis, values.length % 2 == 1 ? values[middle] : (values[middle - 1] + values[middle]) / 2.0);
        });
        return median;
    }

    // Vetor de 12 eixos (leftPercent) de uma ideologia, o mesmo que entra no matching.
    public Map<String, Double> targetVectorOf(String ideologyId, String lang) {
        return targetVectorFor(dataService.getIdeologyById(ideologyId, QuizDataService.normalizeLang(lang)));
    }

    List<IdeologyMatch> findRankedMatches(List<AxisResult> axisResults, String lang) {
        return findRankedMatches(axisResults, lang, null);
    }

    List<IdeologyMatch> findRankedMatches(List<AxisResult> axisResults, String lang, String religion) {
        Map<String, Double> userVector = profileMatchScorer.userVectorFor(axisResults);
        String normalizedLang = QuizDataService.normalizeLang(lang);
        return rankCandidates(userVector, normalizedLang, religion).stream()
                .limit(TOP_MATCHES)
                .map(candidate -> toMatch(candidate, normalizedLang))
                .toList();
    }

    // O percentil compara com o catalogo inteiro; a preferencia religiosa so tira ideologias.
    private List<IdeologyCandidate> rankCandidates(Map<String, Double> userVector, String normalizedLang, String religion) {
        return rankingMemo.get(List.of(normalizedLang, userVector, String.valueOf(religion)),
                () -> computeRanking(userVector, normalizedLang, religion));
    }

    private List<IdeologyCandidate> computeRanking(Map<String, Double> userVector, String normalizedLang, String religion) {
        List<IdeologyCandidate> candidates = dataService.getIdeologies(normalizedLang).stream()
                .map(ideology -> toCandidate(ideology, userVector))
                .toList();
        List<Double> catalogScores = candidates.stream()
                .map(IdeologyCandidate::compatibility)
                .toList();
        double[] percentiles = profileMatchScorer.percentiles(catalogScores);
        return java.util.stream.IntStream.range(0, candidates.size())
                .mapToObj(i -> new IdeologyCandidate(candidates.get(i).ideology(), candidates.get(i).targetVector(),
                        candidates.get(i).compatibility(), percentiles[i]))
                .filter(candidate -> ReligionFilter.allows(candidate.ideology().religions(), candidate.ideology().regions(), religion))
                .sorted(byScoreThenName(religion))
                .toList();
    }

    private Comparator<IdeologyCandidate> byScoreThenName(String religion) {
        return MatchOrder.by(
                IdeologyCandidate::compatibility,
                candidate -> ReligionFilter.sharesReligion(candidate.ideology().religions(), religion),
                candidate -> candidate.ideology().name());
    }

    private IdeologyCandidate toCandidate(Ideology ideology, Map<String, Double> userVector) {
        Map<String, Double> targetVector = targetVectorFor(ideology);
        double compatibility = profileMatchScorer.compatibility(userVector, targetVector);
        return new IdeologyCandidate(ideology, targetVector, compatibility, 0.0);
    }

    private IdeologyCandidate withPercentile(IdeologyCandidate candidate, List<Double> catalogScores) {
        double percentile = profileMatchScorer.percentile(candidate.compatibility(), catalogScores);
        return new IdeologyCandidate(
                candidate.ideology(),
                candidate.targetVector(),
                candidate.compatibility(),
                percentile
        );
    }

    private IdeologyMatch toMatch(IdeologyCandidate candidate, String lang) {
        Ideology ideology = candidate.ideology();
        String shortDescription = shortDescription(ideology.description());
        String longDescription = longDescription(ideology.description(), lang);
        return new IdeologyMatch(
                ideology.id(),
                ideology.name(),
                ideology.category(),
                shortDescription,
                longDescription,
                ideology.phrase(),
                candidate.compatibility(),
                candidate.compatibilityPercentile()
        );
    }

    private Map<String, Double> targetVectorFor(Ideology ideology) {
        IdeologyProfile profile = dataService.getIdeologyProfiles().get(ideology.id());
        if (profile != null && profile.vector() != null && !profile.vector().isEmpty()) {
            return profile.vector();
        }
        if (ideology.vector() != null && !ideology.vector().isEmpty()) {
            return ideology.vector();
        }
        return profileMatchScorer.neutralVector();
    }

    private String shortDescription(String rawDescription) {
        DescriptionParts parts = splitDescription(cleanDescription(rawDescription));
        String[] sentences = parts.summary().split("(?<=[.!?।])\\s+");
        String summary = sentences.length == 0 ? parts.summary() : sentences[0];
        if (sentences.length > 1 && summary.length() < 140) {
            summary = summary + " " + sentences[1];
        }
        return abbreviate(summary, 230);
    }

    private String longDescription(String rawDescription, String lang) {
        boolean en = !QuizDataService.LANG_PT.equals(lang);
        boolean es = QuizDataService.LANG_ES.equals(lang);
        boolean de = QuizDataService.LANG_DE.equals(lang);
        boolean it = QuizDataService.LANG_IT.equals(lang);
        boolean ru = QuizDataService.LANG_RU.equals(lang);
        boolean fr = QuizDataService.LANG_FR.equals(lang);
        boolean zh = QuizDataService.LANG_ZH.equals(lang);
        boolean hi = QuizDataService.LANG_HI.equals(lang);
        boolean ja = QuizDataService.LANG_JA.equals(lang);
        DescriptionParts parts = splitDescription(cleanDescription(rawDescription));
        StringBuilder description = new StringBuilder(parts.summary());
        if (!parts.summary().endsWith(".") && !parts.summary().endsWith("。") && !parts.summary().endsWith("।")) {
            description.append(zh || ja ? "。" : hi ? "।" : ".");
        }
        description.append(ja
                ? "一致度は、あなたの回答がこのプロフィールにどれだけ近いかを示します。"
                : hi
                ? " अनुकूलता बताती है कि आपके जवाब इस प्रोफ़ाइल के कितने क़रीब हैं।"
                : zh
                ? "匹配度表示你的回答与这一画像有多接近。"
                : fr
                ? " La compatibilité indique à quel point vos réponses se rapprochent de ce profil."
                : ru
                ? " Совместимость показывает, насколько ваши ответы близки к этому профилю."
                : it
                ? " La compatibilità indica quanto le tue risposte sono vicine a questo profilo."
                : de
                ? " Die Übereinstimmung zeigt, wie nah deine Antworten an diesem Profil liegen."
                : es
                ? " La compatibilidad indica cuán cerca están tus respuestas de este perfil."
                : en
                ? " Compatibility indicates how close your answers are to this profile."
                : " A compatibilidade indica proximidade entre suas respostas e esse perfil.");
        if (!parts.isEmpty()) {
            if (en) {
                description.append(" ")
                        .append("In practical terms: political values and form of government tend to ")
                        .append("be ")
                        .append(parts.political())
                        .append("; the economy tends to be ")
                        .append(parts.economic())
                        .append("; social norms tend to be ")
                        .append(parts.social())
                        .append(".");
            } else {
                description.append(" ")
                        .append("Em termos práticos: valores políticos e forma de governo tendem a ")
                        .append("ser ")
                        .append(parts.political())
                        .append("; economia tende a ser ")
                        .append(parts.economic())
                        .append("; normas sociais tendem a ser ")
                        .append(parts.social())
                        .append(".");
            }
        }
        return description.toString();
    }

    private DescriptionParts splitDescription(String cleanDescription) {
        String[] split = cleanDescription.split("\\s+Politicamente:", 2);
        String summary = split[0].trim();
        if (split.length == 1) {
            return new DescriptionParts(summary, "", "", "");
        }

        String[] fields = split[1].split("\\s+\\|\\s+");
        String political = fields.length > 0 ? fields[0].trim() : "";
        String economic = fields.length > 1 ? fields[1].replaceFirst("^Economicamente:\\s*", "").trim() : "";
        String social = fields.length > 2 ? fields[2].replaceFirst("^Socialmente:\\s*", "").trim() : "";
        return new DescriptionParts(summary, normalizeProfileField(political), normalizeProfileField(economic), normalizeProfileField(social));
    }

    private String normalizeProfileField(String value) {
        if (value == null || value.isBlank()) {
            return "variável conforme o contexto";
        }
        return value.substring(0, 1).toLowerCase(Locale.ROOT) + value.substring(1);
    }

    private String cleanDescription(String rawDescription) {
        String description = rawDescription == null ? "" : rawDescription.trim().replaceAll("\\s+", " ");
        int noteIndex = description.indexOf("NOTA METODOLÓGICA");
        if (noteIndex >= 0) {
            description = description.substring(0, noteIndex).trim();
        }
        return description;
    }

    private String abbreviate(String value, int maxLength) {
        if (value.length() <= maxLength) {
            return value;
        }
        int cut = value.lastIndexOf(' ', maxLength - 1);
        if (cut < maxLength / 2) {
            cut = maxLength - 1;
        }
        return value.substring(0, cut).trim() + "...";
    }

    private record DescriptionParts(String summary, String political, String economic, String social) {
        private boolean isEmpty() {
            return political.isBlank() && economic.isBlank() && social.isBlank();
        }
    }

    private record IdeologyCandidate(
            Ideology ideology,
            Map<String, Double> targetVector,
            double compatibility,
            double compatibilityPercentile
    ) {
    }
}
