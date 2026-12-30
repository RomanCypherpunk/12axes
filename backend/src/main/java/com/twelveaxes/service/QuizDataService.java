package com.twelveaxes.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.model.Book;
import com.twelveaxes.model.AnswerOption;
import com.twelveaxes.model.ArchetypeQuestion;
import com.twelveaxes.model.AnswerValue;
import com.twelveaxes.model.Axis;
import com.twelveaxes.model.Country;
import com.twelveaxes.model.Election;
import com.twelveaxes.model.ElectionCandidate;
import com.twelveaxes.model.CountryProfile;
import com.twelveaxes.model.Party;
import com.twelveaxes.model.PartyProfile;
import com.twelveaxes.model.GlossaryEntry;
import com.twelveaxes.model.Ideology;
import com.twelveaxes.model.IdeologyProfile;
import com.twelveaxes.model.Personality;
import com.twelveaxes.model.PersonalityProfile;
import com.twelveaxes.model.Question;
import com.twelveaxes.model.QuestionHelpEntry;
import com.twelveaxes.model.QuizPayload;
import jakarta.annotation.PostConstruct;
import java.io.IOException;
import java.io.InputStream;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class QuizDataService {
    public static final String SHORT_VARIANT = "short";
    public static final String EXTENDED_VARIANT = "extended";
    public static final String EXTREME_VARIANT = "extreme";

    public static final String LANG_PT = "pt";
    public static final String LANG_EN = "en";
    public static final String LANG_ES = "es";
    public static final String LANG_DE = "de";
    public static final String LANG_IT = "it";
    public static final String LANG_RU = "ru";
    public static final String LANG_FR = "fr";
    public static final String LANG_ZH = "zh";
    public static final String LANG_HI = "hi";
    public static final String LANG_JA = "ja";
    /** Idiomas gerados por i18n-tools/sync.py a partir do inglês: o que faltar neles usa o inglês. */
    public static final java.util.List<String> GENERATED_LANGS = java.util.List.of(LANG_ES, LANG_DE, LANG_IT, LANG_RU, LANG_FR, LANG_ZH, LANG_HI, LANG_JA);

    private final ObjectMapper objectMapper;
    private Map<String, LocaleBundle> bundles;
    private Map<String, IdeologyProfile> ideologyProfiles;
    private Map<String, CountryProfile> countryProfiles;
    private Map<String, PartyProfile> partyProfiles;
    private Map<String, PersonalityProfile> personalityProfiles;
    private Map<String, Book> books;
    private List<ArchetypeQuestion> archetypeQuestions;
    private java.util.Map<String, ArchetypeQuestion.Option> archetypeOptions;
    private List<Election> elections;

    // Textos por locale: profiles/vetores são independentes de idioma e ficam fora do bundle.
    private record LocaleBundle(
            List<Axis> axes,
            List<Question> questions,
            List<Ideology> ideologies,
            Map<String, Ideology> ideologiesById,
            List<Country> countries,
            Map<String, Country> countriesById,
            List<Personality> personalities,
            Map<String, Personality> personalitiesById,
            List<Party> parties,
            Map<String, Party> partiesById
    ) {
        static LocaleBundle of(
                List<Axis> axes,
                List<Question> questions,
                List<Ideology> ideologies,
                List<Country> countries,
                List<Personality> personalities,
                List<Party> parties
        ) {
            Map<String, Country> countriesById =
                    countries.stream().collect(Collectors.toUnmodifiableMap(Country::id, Function.identity()));
            // O nome do pais vem do mesmo idioma do bundle, para o front mostrar "Partido, Pais".
            List<Party> resolvedParties = parties.stream()
                    .map(party -> {
                        Country country = countriesById.get(party.countryId());
                        return country == null ? party : party.withCountry(country.name(), country.flagPath());
                    })
                    .toList();
            return new LocaleBundle(
                    axes,
                    questions,
                    ideologies,
                    ideologies.stream().collect(Collectors.toUnmodifiableMap(Ideology::id, Function.identity())),
                    countries,
                    countriesById,
                    personalities,
                    personalities.stream().collect(Collectors.toUnmodifiableMap(Personality::id, Function.identity())),
                    resolvedParties,
                    resolvedParties.stream().collect(Collectors.toUnmodifiableMap(Party::id, Function.identity()))
            );
        }
    }

    public QuizDataService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @PostConstruct
    void loadData() throws IOException {
        List<Axis> axes = readJson("data/axes.json", new TypeReference<>() {});
        List<Question> questions = QuestionHelpResolver.attach(
                GlossaryResolver.attach(
                        readJson("data/questions-pool.json", new TypeReference<>() {}),
                        readJson("data/glossary.json", new TypeReference<List<GlossaryEntry>>() {}),
                        "glossary.json"
                ),
                readOptionalJson("data/question-help.json", new TypeReference<List<QuestionHelpEntry>>() {}),
                "question-help.json"
        );
        List<Ideology> ideologies = readJson("data/ideologies.json", new TypeReference<>() {});
        List<Country> countries = readJson("data/countries.json", new TypeReference<>() {});
        List<Personality> personalities = readJson("data/personalities.json", new TypeReference<>() {});
        List<Party> parties = readOptionalJson("data/parties.json", new TypeReference<List<Party>>() {});

        // Mapas na ordem dos JSONs: toUnmodifiableMap embaralha a iteracao a cada
        // JVM, o que mudava os exemplos da tensao entre reinicios do servidor.
        List<IdeologyProfile> profiles = readJson("data/ideology-profiles.json", new TypeReference<>() {});
        ideologyProfiles = profiles.stream()
                .collect(Collectors.collectingAndThen(
                        Collectors.toMap(IdeologyProfile::ideologyId, Function.identity(), (a, b) -> b, java.util.LinkedHashMap::new),
                        java.util.Collections::unmodifiableMap));
        List<CountryProfile> countryProfileList = readJson("data/countries-profiles.json", new TypeReference<>() {});
        countryProfiles = countryProfileList.stream()
                .collect(Collectors.collectingAndThen(
                        Collectors.toMap(CountryProfile::countryId, Function.identity(), (a, b) -> b, java.util.LinkedHashMap::new),
                        java.util.Collections::unmodifiableMap));
        List<PersonalityProfile> personalityProfileList = readJson("data/personality-profiles.json", new TypeReference<>() {});
        personalityProfiles = personalityProfileList.stream()
                .collect(Collectors.collectingAndThen(
                        Collectors.toMap(PersonalityProfile::personalityId, Function.identity(), (a, b) -> b, java.util.LinkedHashMap::new),
                        java.util.Collections::unmodifiableMap));

        List<PartyProfile> partyProfileList =
                readOptionalJson("data/parties-profiles.json", new TypeReference<List<PartyProfile>>() {});
        partyProfiles = partyProfileList.stream()
                .collect(Collectors.collectingAndThen(
                        Collectors.toMap(PartyProfile::partyId, Function.identity(), (a, b) -> b, java.util.LinkedHashMap::new),
                        java.util.Collections::unmodifiableMap));

        archetypeQuestions = readJson("data/archetype-trees.json", new TypeReference<>() {});
        validateArchetypeQuestions(axes);

        LocaleBundle pt = LocaleBundle.of(axes, questions, ideologies, countries, personalities, parties);
        LocaleBundle en = buildLocaleBundle(pt, LANG_EN);
        LocaleBundle es = buildLocaleBundle(en, LANG_ES);
        LocaleBundle de = buildLocaleBundle(en, LANG_DE);
        LocaleBundle it = buildLocaleBundle(en, LANG_IT);
        LocaleBundle ru = buildLocaleBundle(en, LANG_RU);
        LocaleBundle fr = buildLocaleBundle(en, LANG_FR);
        LocaleBundle zh = buildLocaleBundle(en, LANG_ZH);
        LocaleBundle hi = buildLocaleBundle(en, LANG_HI);
        LocaleBundle ja = buildLocaleBundle(en, LANG_JA);
        bundles = Map.of(LANG_PT, pt, LANG_EN, en, LANG_ES, es, LANG_DE, de, LANG_IT, it, LANG_RU, ru, LANG_FR, fr, LANG_ZH, zh, LANG_HI, hi, LANG_JA, ja);

        List<Book> bookList = readJson("data/books.json", new TypeReference<>() {});
        List<String> unknownBookAuthors = bookList.stream()
                .map(Book::personalityId)
                .filter(id -> !pt.personalitiesById().containsKey(id))
                .toList();
        if (!unknownBookAuthors.isEmpty()) {
            throw new IllegalStateException("books.json cita personalidades inexistentes: " + unknownBookAuthors);
        }
        books = bookList.stream()
                .collect(Collectors.toUnmodifiableMap(Book::personalityId, Function.identity()));

        validateCountryProfiles(pt);

        elections = List.copyOf(readOptionalJson("data/elections.json", new TypeReference<List<Election>>() {}));
        validateElections(elections, pt.personalitiesById().keySet(), pt.partiesById().keySet());
        validateIdeologyProfiles(pt);
        validateIdeologyPersonalityLinks(pt);
        validatePersonalityProfiles(pt);
        validateParties(pt);
    }

    // Overlays em data/i18n/<lang>/*.json trazem só os campos de texto, chaveados por id.
    // Item sem tradução (ou arquivo ausente) cai no idioma base: PT para o inglês, inglês para os demais. Nada quebra.
    private LocaleBundle buildLocaleBundle(LocaleBundle base, String lang) throws IOException {
        String dir = "data/i18n/" + lang + "/";
        Map<String, Map<String, String>> axesTr = readOverlay(dir + "axes.json");
        Map<String, Map<String, String>> questionsTr = readOverlay(dir + "questions.json");
        Map<String, Map<String, String>> ideologiesTr = readOverlay(dir + "ideologies.json");
        Map<String, Map<String, String>> countriesTr = readOverlay(dir + "countries.json");
        Map<String, Map<String, String>> personalitiesTr = readOverlay(dir + "personalities.json");
        Map<String, Map<String, String>> partiesTr = readOverlay(dir + "parties.json");

        List<Axis> axes = base.axes().stream().map(axis -> {
            Map<String, String> tr = axesTr.get(axis.id());
            if (tr == null) return axis;
            return new Axis(
                    axis.id(),
                    tr.getOrDefault("label", axis.label()),
                    tr.getOrDefault("leftPole", axis.leftPole()),
                    tr.getOrDefault("rightPole", axis.rightPole()),
                    axis.leftColor(),
                    axis.rightColor()
            );
        }).toList();

        List<Question> translatedQuestions = base.questions().stream().map(question -> {
            Map<String, String> tr = questionsTr.get(question.id());
            if (tr == null || tr.get("text") == null) return question;
            return question.withText(tr.get("text"));
        }).toList();
        // Os termos são procurados no texto traduzido: sem overlay do glossário no idioma, não há tooltip.
        // Pergunta sem explicação no idioma: o inglês fica sem ela (nunca em PT); os demais usam a do inglês.
        List<Question> questions = QuestionHelpResolver.attach(
                GlossaryResolver.attach(
                        translatedQuestions,
                        readOptionalJson(dir + "glossary.json", new TypeReference<List<GlossaryEntry>>() {}),
                        dir + "glossary.json"
                ),
                helpForLocale(lang, dir + "question-help.json", translatedQuestions),
                dir + "question-help.json"
        );
        if (!LANG_EN.equals(lang)) {
            questions = keepBaseHelpWhenMissing(questions, base.questions());
        }

        List<Ideology> ideologies = base.ideologies().stream().map(ideology -> {
            Map<String, String> tr = ideologiesTr.get(ideology.id());
            if (tr == null) return ideology;
            return new Ideology(
                    ideology.id(),
                    tr.getOrDefault("name", ideology.name()),
                    tr.getOrDefault("category", ideology.category()),
                    tr.getOrDefault("description", ideology.description()),
                    tr.getOrDefault("phrase", ideology.phrase()),
                    ideology.countryId(),
                    ideology.personalityId(),
                    ideology.vector(),
                    ideology.religions(),
                    ideology.regions()
            );
        }).toList();

        List<Country> countries = base.countries().stream().map(country -> {
            Map<String, String> tr = countriesTr.get(country.id());
            if (tr == null) tr = Map.of();
            return new Country(
                    country.id(),
                    tr.getOrDefault("name", country.name()),
                    tr.getOrDefault("category", country.category()),
                    tr.getOrDefault("description", country.description()),
                    country.flagPath(),
                    country.flagKind(),
                    country.flagSourceName(),
                    country.flagSourceUrl(),
                    country.flagNote(),
                    country.historical(),
                    country.region(),
                    YearText.localize(country.period(), lang),
                    country.vector(),
                    country.religions(),
                    country.regions()
            );
        }).toList();

        List<Personality> personalities = base.personalities().stream().map(personality -> {
            Map<String, String> tr = personalitiesTr.get(personality.id());
            if (tr == null) tr = Map.of();
            return new Personality(
                    personality.id(),
                    tr.getOrDefault("name", personality.name()),
                    tr.getOrDefault("role", personality.role()),
                    personality.category(),
                    YearText.localize(tr.getOrDefault("lifespan", personality.lifespan()), lang),
                    tr.getOrDefault("description", personality.description()),
                    personality.imagePath(),
                    personality.imageSourceName(),
                    personality.imageSourceUrl(),
                    personality.imageNote(),
                    personality.religions(),
                    personality.regions()
            );
        }).toList();

        List<Party> parties = base.parties().stream().map(party -> {
            Map<String, String> tr = partiesTr.get(party.id());
            if (tr == null) tr = Map.of();
            return party.withText(
                    tr.getOrDefault("name", party.name()),
                    tr.getOrDefault("category", party.category()),
                    tr.getOrDefault("description", party.description()))
                    .withPeriod(YearText.localize(party.period(), lang));
        }).toList();

        return LocaleBundle.of(axes, questions, ideologies, countries, personalities, parties);
    }

    // O inglês é mantido à mão e erro nele derruba o startup. Nos idiomas gerados, a ajuda de uma pergunta
    // que já saiu do catálogo é ignorada até a próxima sincronização.
    private List<QuestionHelpEntry> helpForLocale(String lang, String path, List<Question> questions) throws IOException {
        List<QuestionHelpEntry> entries = readOptionalJson(path, new TypeReference<List<QuestionHelpEntry>>() {});
        if (LANG_EN.equals(lang)) {
            return entries;
        }
        Set<String> ids = questions.stream().map(Question::id).collect(Collectors.toSet());
        return entries.stream().filter(entry -> ids.contains(entry.id())).toList();
    }

    private static List<Question> keepBaseHelpWhenMissing(List<Question> translated, List<Question> base) {
        Map<String, Question> baseById = base.stream().collect(Collectors.toMap(Question::id, Function.identity()));
        return translated.stream()
                .map(question -> question.help() != null ? question : question.withHelp(baseById.get(question.id()).help()))
                .toList();
    }

    private Map<String, Map<String, String>> readOverlay(String path) throws IOException {
        ClassPathResource resource = new ClassPathResource(path);
        if (!resource.exists()) {
            return Map.of();
        }
        List<Map<String, String>> items;
        try (InputStream input = resource.getInputStream()) {
            items = objectMapper.readValue(input, new TypeReference<>() {});
        }
        return items.stream().collect(Collectors.toUnmodifiableMap(item -> item.get("id"), Function.identity()));
    }

    public static String normalizeLang(String lang) {
        if (lang == null) {
            return LANG_PT;
        }
        String normalized = lang.trim().toLowerCase();
        if (normalized.equals(LANG_ES) || normalized.startsWith("es-")) {
            return LANG_ES;
        }
        if (normalized.equals(LANG_DE) || normalized.startsWith("de-")) {
            return LANG_DE;
        }
        if (normalized.equals(LANG_IT) || normalized.startsWith("it-")) {
            return LANG_IT;
        }
        if (normalized.equals(LANG_RU) || normalized.startsWith("ru-")) {
            return LANG_RU;
        }
        if (normalized.equals(LANG_FR) || normalized.startsWith("fr-")) {
            return LANG_FR;
        }
        if (normalized.equals(LANG_ZH) || normalized.startsWith("zh-")) {
            return LANG_ZH;
        }
        if (normalized.equals(LANG_HI) || normalized.startsWith("hi-")) {
            return LANG_HI;
        }
        if (normalized.equals(LANG_JA) || normalized.startsWith("ja-")) {
            return LANG_JA;
        }
        return switch (normalized) {
            case LANG_EN, "en-us", "en-gb" -> LANG_EN;
            default -> LANG_PT;
        };
    }

    private LocaleBundle bundle(String lang) {
        return bundles.get(normalizeLang(lang));
    }

    private void validateCountryProfiles(LocaleBundle pt) {
        List<String> missing = pt.countries().stream()
                .map(Country::id)
                .filter(id -> !countryProfiles.containsKey(id))
                .toList();
        if (!missing.isEmpty()) {
            throw new IllegalStateException(
                    "Todo pais precisa de um perfil em countries-profiles.json. Faltando: " + missing
            );
        }

        List<String> unknown = countryProfiles.keySet().stream()
                .filter(id -> !pt.countriesById().containsKey(id))
                .toList();
        if (!unknown.isEmpty()) {
            throw new IllegalStateException(
                    "countries-profiles.json aponta para paises inexistentes: " + unknown
            );
        }
    }

    private void validateIdeologyProfiles(LocaleBundle pt) {
        List<String> missing = pt.ideologies().stream()
                .map(Ideology::id)
                .filter(id -> !ideologyProfiles.containsKey(id))
                .toList();
        if (!missing.isEmpty()) {
            throw new IllegalStateException(
                    "Toda ideologia precisa de um perfil em ideology-profiles.json. Faltando: " + missing
            );
        }
    }

    private void validateIdeologyPersonalityLinks(LocaleBundle pt) {
        List<String> broken = pt.ideologies().stream()
                // personalityId e opcional (como countryId): so existe quando ha uma referencia clara.
                .filter(ideology -> ideology.personalityId() != null
                        && !pt.personalitiesById().containsKey(ideology.personalityId()))
                .map(ideology -> ideology.id() + " -> " + ideology.personalityId())
                .toList();
        if (!broken.isEmpty()) {
            throw new IllegalStateException(
                    "O personalityId de uma ideologia, quando informado, precisa resolver para uma personalidade existente. Inválidos: " + broken
            );
        }
    }

    private void validatePersonalityProfiles(LocaleBundle pt) {
        List<String> missing = pt.personalities().stream()
                .map(Personality::id)
                .filter(id -> !personalityProfiles.containsKey(id))
                .toList();
        if (!missing.isEmpty()) {
            throw new IllegalStateException(
                    "Toda personalidade precisa de um perfil em personality-profiles.json. Faltando: " + missing
            );
        }
    }

    // Todo partido precisa de perfil com vetor, de um pais existente e de uma categoria valida;
    // erro de digitacao no JSON nao pode passar em silencio.
    private void validateParties(LocaleBundle pt) {
        List<String> missingProfile = pt.parties().stream()
                .map(Party::id)
                .filter(id -> !partyProfiles.containsKey(id))
                .toList();
        if (!missingProfile.isEmpty()) {
            throw new IllegalStateException(
                    "Todo partido precisa de um perfil em parties-profiles.json. Faltando: " + missingProfile);
        }
        List<String> unknownProfile = partyProfiles.keySet().stream()
                .filter(id -> !pt.partiesById().containsKey(id))
                .toList();
        if (!unknownProfile.isEmpty()) {
            throw new IllegalStateException(
                    "parties-profiles.json aponta para partidos inexistentes: " + unknownProfile);
        }
        List<String> brokenCountry = pt.parties().stream()
                .filter(party -> party.countryId() == null || !pt.countriesById().containsKey(party.countryId()))
                .map(party -> party.id() + " -> " + party.countryId())
                .toList();
        if (!brokenCountry.isEmpty()) {
            throw new IllegalStateException(
                    "Todo partido precisa de um countryId que resolva para um pais existente. Invalidos: "
                            + brokenCountry);
        }
        List<String> brokenCategory = pt.parties().stream()
                .filter(party -> !Party.CATEGORIES.contains(party.category()))
                .map(party -> party.id() + " -> " + party.category())
                .toList();
        if (!brokenCategory.isEmpty()) {
            throw new IllegalStateException(
                    "Categoria de partido invalida (use " + Party.CATEGORIES + "): " + brokenCategory);
        }
    }

    public QuizPayload getQuiz() {
        return getQuiz(SHORT_VARIANT);
    }

    public QuizPayload getQuiz(String variant) {
        return getQuiz(variant, LANG_PT);
    }

    public QuizPayload getQuiz(String variant, String lang) {
        String normalizedVariant = normalizeVariant(variant);
        String normalizedLang = normalizeLang(lang);
        LocaleBundle data = bundle(normalizedLang);
        int questionsPerAxis = switch (normalizedVariant) {
            case EXTREME_VARIANT -> 0;
            case EXTENDED_VARIANT -> 4;
            // 2 por eixo: as 9 árvores de arquétipo, espalhadas entre as perguntas, completam o quiz curto.
            default -> 2;
        };
        int questionCount = normalizedVariant.equals(EXTREME_VARIANT)
                ? data.questions().size()
                : questionsPerAxis * data.axes().size();
        String description = switch (normalizedLang) {
            case LANG_EN -> "A quiz of " + questionCount + " questions to estimate your position on the 12 political axes.";
            case LANG_ES -> "Un cuestionario de " + questionCount + " preguntas para estimar tu posición en los 12 ejes políticos.";
            case LANG_ZH -> "这套测试共" + questionCount + "道题，用来估计你在12条政治轴上的位置。";
            case LANG_JA -> "12の政治的な軸におけるあなたの立ち位置を推定する、全" + questionCount + "問の診断です。";
            case LANG_HI -> "12 राजनीतिक अक्षों पर आपकी स्थिति आँकने के लिए " + questionCount + " सवालों की प्रश्नोत्तरी।";
            case LANG_FR -> "Un test de " + questionCount + " questions pour estimer votre position sur les 12 axes politiques.";
            case LANG_RU -> "Тест из " + questionCount + " вопросов, который оценивает вашу позицию по 12 политическим осям.";
            case LANG_IT -> "Un test di " + questionCount + " domande per stimare la tua posizione sui 12 assi politici.";
            case LANG_DE -> "Ein Test mit " + questionCount + " Fragen, um deine Position auf den 12 politischen Achsen zu bestimmen.";
            default -> "Um quiz de " + questionCount + " perguntas para estimar sua posição nos 12 eixos políticos.";
        };
        return new QuizPayload(
                "12 Axes",
                description,
                normalizedVariant,
                questionCount,
                questionsPerAxis,
                data.axes(),
                data.questions(),
                answerOptions(normalizedLang),
                // As árvores de arquétipo (iguais para todos): o front as espalha entre as perguntas.
                archetypeQuestions.stream().map(question -> question.view(normalizedLang)).toList()
        );
    }

    public List<ArchetypeQuestion> getArchetypeQuestions() {
        return archetypeQuestions;
    }

    /** Idiomas com texto em todas as alternativas das árvores de arquétipo. */
    private static final List<String> ARCHETYPE_LANGS = List.of("pt", "en");
    private static final int ARCHETYPE_MAX_DEPTH = 3;

    /** Alternativas finais (as que pontuam), por id. */
    public java.util.Map<String, ArchetypeQuestion.Option> getArchetypeLeaves() {
        return archetypeOptions;
    }

    // Cada efeito precisa apontar para um eixo real com valor 0–100, e cada alternativa precisa ter ou próxima
    // pergunta ou efeitos (nunca os dois): um erro de digitação no JSON distorceria resultados em silêncio.
    private void validateArchetypeQuestions(List<Axis> axes) {
        java.util.Set<String> axisIds = axes.stream().map(Axis::id).collect(Collectors.toSet());
        java.util.Map<String, ArchetypeQuestion.Option> all = new java.util.LinkedHashMap<>();
        for (ArchetypeQuestion question : archetypeQuestions) {
            requireTexts(question.id(), question.label());
            requireTexts(question.id(), question.text());
            if (question.help() != null) {
                requireTexts(question.id() + "/help", question.help());
            }
            if (question.glossary() != null) {
                for (ArchetypeQuestion.GlossaryTerm entry : question.glossary()) {
                    requireTexts(question.id() + "/glossary", entry.match());
                    requireTexts(question.id() + "/glossary", entry.term());
                    requireTexts(question.id() + "/glossary", entry.definition());
                }
            }
            validateArchetypeOptions(question.id(), question.options(), 1, axisIds, all);
        }
        archetypeOptions = java.util.Collections.unmodifiableMap(all);
    }

    private void validateArchetypeOptions(String themeId, List<ArchetypeQuestion.Option> options, int depth,
                                          java.util.Set<String> axisIds, java.util.Map<String, ArchetypeQuestion.Option> all) {
        if (depth > ARCHETYPE_MAX_DEPTH || options == null || options.isEmpty()) {
            throw new IllegalStateException("archetype-trees.json: níveis inválidos em " + themeId);
        }
        for (ArchetypeQuestion.Option option : options) {
            if (all.put(option.id(), option) != null || !option.id().startsWith(themeId + "-")) {
                throw new IllegalStateException("archetype-trees.json: id inválido ou repetido: " + option.id());
            }
            requireTexts(option.id(), option.text());
            boolean hasEffects = option.effects() != null && !option.effects().isEmpty();
            if (hasEffects == (option.next() != null)) {
                throw new IllegalStateException("archetype-trees.json: " + option.id() + " precisa ter next ou effects");
            }
            if (option.next() != null) {
                requireTexts(option.id(), option.next().text());
                validateArchetypeOptions(themeId, option.next().options(), depth + 1, axisIds, all);
                continue;
            }
            option.effects().forEach((axisId, value) -> {
                if (!axisIds.contains(axisId) || value == null || value < 0 || value > 100) {
                    throw new IllegalStateException("archetype-trees.json: efeito inválido em "
                            + option.id() + " -> " + axisId + "=" + value);
                }
            });
        }
    }

    private static void requireTexts(String where, java.util.Map<String, String> texts) {
        for (String lang : ARCHETYPE_LANGS) {
            if (texts == null || texts.get(lang) == null || texts.get(lang).isBlank()) {
                throw new IllegalStateException("archetype-trees.json: texto " + lang + " faltando em " + where);
            }
        }
    }

    public List<Axis> getAxes() {
        return getAxes(LANG_PT);
    }

    public List<Axis> getAxes(String lang) {
        return bundle(lang).axes();
    }

    public List<Question> getQuestions() {
        return bundle(LANG_PT).questions();
    }

    public List<Question> getQuestions(String variant) {
        normalizeVariant(variant);
        return bundle(LANG_PT).questions();
    }

    public List<Question> getQuestionsForLang(String lang) {
        return bundle(lang).questions();
    }

    public List<Ideology> getIdeologies() {
        return getIdeologies(LANG_PT);
    }

    public List<Ideology> getIdeologies(String lang) {
        return bundle(lang).ideologies();
    }

    public Ideology getIdeologyById(String id) {
        return getIdeologyById(id, LANG_PT);
    }

    public Ideology getIdeologyById(String id, String lang) {
        return bundle(lang).ideologiesById().get(id);
    }

    public Country getCountryById(String id) {
        return getCountryById(id, LANG_PT);
    }

    public Country getCountryById(String id, String lang) {
        return bundle(lang).countriesById().get(id);
    }

    public List<Personality> getPersonalities() {
        return getPersonalities(LANG_PT);
    }

    public List<Personality> getPersonalities(String lang) {
        return bundle(lang).personalities();
    }

    public Personality getPersonalityById(String id) {
        return getPersonalityById(id, LANG_PT);
    }

    public Personality getPersonalityById(String id, String lang) {
        return bundle(lang).personalitiesById().get(id);
    }

    public Map<String, Book> getBooks() {
        return books;
    }

    public Map<String, IdeologyProfile> getIdeologyProfiles() {
        return ideologyProfiles;
    }

    public List<Country> getCountries() {
        return getCountries(LANG_PT);
    }

    public List<Country> getCountries(String lang) {
        return bundle(lang).countries();
    }

    public Map<String, CountryProfile> getCountryProfiles() {
        return countryProfiles;
    }

    public List<Party> getParties() {
        return getParties(LANG_PT);
    }

    public List<Party> getParties(String lang) {
        return bundle(lang).parties();
    }

    public Party getPartyById(String id, String lang) {
        return bundle(lang).partiesById().get(id);
    }

    public Map<String, PartyProfile> getPartyProfiles() {
        return partyProfiles;
    }

    // Eleicoes ativas (elections.json); todos os candidatos e partidos precisam existir no catalogo.
    public List<Election> getElections() {
        return elections;
    }

    // Um id errado em elections.json derruba a subida com o id na mensagem, em vez de sumir em silencio.
    public static void validateElections(List<Election> elections, java.util.Set<String> personalityIds,
            java.util.Set<String> partyIds) {
        List<String> broken = new java.util.ArrayList<>();
        for (Election election : elections) {
            if (election.candidates() == null || election.candidates().isEmpty()) {
                broken.add(election.id() + " sem candidatos");
                continue;
            }
            for (ElectionCandidate candidate : election.candidates()) {
                if (!personalityIds.contains(candidate.personalityId())) {
                    broken.add(election.id() + " -> personalityId inexistente: " + candidate.personalityId());
                }
                if (!partyIds.contains(candidate.partyId())) {
                    broken.add(election.id() + " -> partyId inexistente: " + candidate.partyId());
                }
            }
        }
        if (!broken.isEmpty()) {
            throw new IllegalStateException("elections.json invalido: " + broken);
        }
    }

    public Map<String, PersonalityProfile> getPersonalityProfiles() {
        return personalityProfiles;
    }


    private List<AnswerOption> answerOptions(String lang) {
        return Arrays.stream(AnswerValue.values())
                .map(value -> new AnswerOption(value, labelFor(value, lang), value.scoreTowardAgreement()))
                .toList();
    }

    private String labelFor(AnswerValue value, String lang) {
        if (LANG_JA.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "強くそう思う";
                case AGREE -> "そう思う";
                case NEUTRAL -> "どちらでもない・場合による";
                case DISAGREE -> "そう思わない";
                case STRONGLY_DISAGREE -> "まったくそう思わない";
            };
        }
        if (LANG_HI.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "पूरी तरह सहमत";
                case AGREE -> "सहमत";
                case NEUTRAL -> "तटस्थ या निर्भर करता है";
                case DISAGREE -> "असहमत";
                case STRONGLY_DISAGREE -> "पूरी तरह असहमत";
            };
        }
        if (LANG_ZH.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "非常同意";
                case AGREE -> "同意";
                case NEUTRAL -> "中立或视情况而定";
                case DISAGREE -> "不同意";
                case STRONGLY_DISAGREE -> "非常不同意";
            };
        }
        if (LANG_FR.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "Tout à fait d’accord";
                case AGREE -> "D’accord";
                case NEUTRAL -> "Neutre ou ça dépend";
                case DISAGREE -> "Pas d’accord";
                case STRONGLY_DISAGREE -> "Pas du tout d’accord";
            };
        }
        if (LANG_RU.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "Полностью согласен(-на)";
                case AGREE -> "Согласен(-на)";
                case NEUTRAL -> "Нейтрально или зависит";
                case DISAGREE -> "Не согласен(-на)";
                case STRONGLY_DISAGREE -> "Категорически не согласен(-на)";
            };
        }
        if (LANG_IT.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "Completamente d'accordo";
                case AGREE -> "D'accordo";
                case NEUTRAL -> "Neutrale o dipende";
                case DISAGREE -> "In disaccordo";
                case STRONGLY_DISAGREE -> "Completamente in disaccordo";
            };
        }
        if (LANG_DE.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "Stimme voll zu";
                case AGREE -> "Stimme zu";
                case NEUTRAL -> "Neutral oder Kommt darauf an";
                case DISAGREE -> "Stimme nicht zu";
                case STRONGLY_DISAGREE -> "Stimme überhaupt nicht zu";
            };
        }
        if (LANG_ES.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "Totalmente de acuerdo";
                case AGREE -> "De acuerdo";
                case NEUTRAL -> "Neutral o Depende";
                case DISAGREE -> "En desacuerdo";
                case STRONGLY_DISAGREE -> "Totalmente en desacuerdo";
            };
        }
        if (LANG_EN.equals(lang)) {
            return switch (value) {
                case STRONGLY_AGREE -> "Strongly agree";
                case AGREE -> "Agree";
                case NEUTRAL -> "Neutral or It depends";
                case DISAGREE -> "Disagree";
                case STRONGLY_DISAGREE -> "Strongly disagree";
            };
        }
        return switch (value) {
            case STRONGLY_AGREE -> "Concordo totalmente";
            case AGREE -> "Concordo";
            case NEUTRAL -> "Neutro ou Depende";
            case DISAGREE -> "Discordo";
            case STRONGLY_DISAGREE -> "Discordo totalmente";
        };
    }

    public String normalizeVariant(String variant) {
        if (variant == null || variant.isBlank()) {
            return SHORT_VARIANT;
        }
        return switch (variant.trim().toLowerCase()) {
            case SHORT_VARIANT, "curta" -> SHORT_VARIANT;
            case EXTENDED_VARIANT, "extensa" -> EXTENDED_VARIANT;
            case EXTREME_VARIANT, "extrema", "240", "240questions" -> EXTREME_VARIANT;
            default -> throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Versão de quiz inválida");
        };
    }

    private <T> List<T> readOptionalJson(String path, TypeReference<List<T>> type) throws IOException {
        if (!new ClassPathResource(path).exists()) {
            return List.of();
        }
        return readJson(path, type);
    }

    private <T> T readJson(String path, TypeReference<T> type) throws IOException {
        ClassPathResource resource = new ClassPathResource(path);
        try (InputStream input = resource.getInputStream()) {
            return objectMapper.readValue(input, type);
        }
    }
}
