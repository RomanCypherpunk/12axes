package com.twelveaxes.service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Locale;
import java.util.Set;

/**
 * Preferencia religiosa opcional do usuario nas recomendacoes.
 *
 * O filtro EXCLUI em vez de exigir: com "catholic" escolhido, some apenas o
 * perfil ligado a outra das religioes selecionaveis e nao ao cristianismo
 * (Arabia Saudita, Khomeini, ou um protestante como Lutero). Perfis seculares ([]) ou so com "other"
 * (xintoismo, sikhismo, religioes antigas) continuam aparecendo. A
 * compatibilidade de cada perfil nao muda; muda so quem entra no ranking.
 *
 * "other" tambem pode ser escolhido pelo usuario ("outra religiao"): some todo perfil ligado a
 * uma das religioes selecionaveis, EXCETO os que trazem a marca "other" (que diz que o perfil inclui religioes
 * fora das selecionaveis ou nao depende de nenhuma: Roma pagã, Japao, ideologias neutras). Ficam tambem os perfis so
 * com "other" (xintoismo, sikhismo, religioes antigas) e os seculares ([]).
 *
 * O marcador "only" (ex.: ["judaism", "only"]) torna o perfil exclusivo: ele so
 * aparece para quem escolheu uma das religioes listadas. Quem escolheu "nenhuma"
 * (ou nao escolheu) tambem nao o ve. Serve para perfis cuja identidade e a propria
 * religiao, como o Sionismo Trabalhista.
 */
public final class ReligionFilter {
    /** Denominacoes cristas: o cristianismo e dividido em tres para que cada perfil e cada usuario tenha uma. */
    public static final List<String> CHRISTIAN = List.of("catholic", "protestant", "orthodox");

    /**
     * Valor antigo (links compartilhados ate a divisao em denominacoes): vale como "qualquer
     * denominacao crista". Nenhum perfil usa mais este valor, so a preferencia do usuario.
     */
    public static final String LEGACY_CHRISTIANITY = "christianity";

    /** Vertentes islamicas: o islamismo e dividido em duas (sunita e xiita), como o cristianismo, para que cada perfil e cada usuario tenha uma. */
    public static final List<String> ISLAMIC = List.of("sunni", "shia");

    /**
     * Valor "so muçulmano", sem vertente (e dos links compartilhados ate a divisao em vertentes): vale como "qualquer vertente
     * islamica". Nenhum perfil usa mais este valor, so a preferencia do usuario.
     */
    public static final String LEGACY_ISLAM = "islam";

    /** Religioes que o usuario pode escolher. */
    public static final List<String> SELECTABLE =
            List.of("catholic", "protestant", "orthodox", "sunni", "shia", "judaism", "buddhism", "hinduism");

    /**
     * "Outra religiao": preferencia do usuario fora das selecionaveis acima. Oculta os perfis ligados
     * a uma religiao especifica e mantem os so com "other" e os seculares.
     */
    public static final String OTHER = "other";

    /** Marcador de exclusividade: o perfil so aparece para quem escolheu uma das religioes listadas. */
    public static final String ONLY = "only";

    /** Valores aceitos no campo religions dos catalogos. */
    public static final Set<String> ALLOWED =
            Set.of("catholic", "protestant", "orthodox", "sunni", "shia", "judaism", "buddhism", "hinduism", "other", ONLY);

    /** Perfis com religiao &le; este valor no polo irreligioso precisam de ao menos uma religiao. */
    public static final double RELIGIOUS_THRESHOLD = 35.0;

    private ReligionFilter() {
    }

    /**
     * Valor valido da URL, ou null (sem filtro) para ausente/desconhecido. Aceita uma ou varias religioes
     * separadas por virgula ("catholic,protestant"): o filtro mostra quem combina com qualquer uma. Devolve a
     * lista sem repeticao e na ordem das selecionaveis, para o mesmo conjunto sempre dar o mesmo texto.
     */
    public static String normalize(String raw) {
        if (raw == null) {
            return null;
        }
        List<String> order = new ArrayList<>(SELECTABLE);
        order.add(OTHER);
        order.add(LEGACY_CHRISTIANITY);
        order.add(LEGACY_ISLAM);
        List<String> kept = new ArrayList<>();
        for (String part : raw.split(",")) {
            String value = part.trim().toLowerCase(Locale.ROOT);
            if (order.contains(value) && !kept.contains(value)) {
                kept.add(value);
            }
        }
        if (kept.isEmpty()) {
            return null;
        }
        kept.sort(Comparator.comparingInt(order::indexOf));
        return String.join(",", kept);
    }

    /**
     * Regioes do quiz regional. O usuario escolhe uma; "global" (ou nenhuma) nao filtra. Perfis (personalidades e
     * partidos e paises) marcados so com "global" (Africa) aparecem apenas no modo Global; ideologias sem marcacao aparecem
     * em todos os modos.
     */
    public static final List<String> REGIONS = List.of("latam", "europe", "asia");

    /** Valores aceitos no campo regions dos catalogos. */
    public static final Set<String> ALLOWED_REGIONS = Set.of("latam", "europe", "asia", "global");

    /** Separa a religiao da regiao na preferencia combinada que percorre os servicos ("catholic@latam"). */
    private static final char REGION_SEPARATOR = '@';

    /**
     * Preferencia combinada de religiao e regiao: o texto que os servicos recebem como "religion". Sem regiao (ou
     * "global") fica igual a {@link #normalize(String)}.
     */
    public static String normalize(String rawReligion, String rawRegion) {
        String religion = normalize(rawReligion);
        String region = normalizeRegion(rawRegion);
        if (region == null) {
            return religion;
        }
        return (religion == null ? "" : religion) + REGION_SEPARATOR + region;
    }

    /** Regiao valida da URL, ou null (modo Global, sem filtro). */
    public static String normalizeRegion(String raw) {
        if (raw == null) {
            return null;
        }
        String value = raw.trim().toLowerCase(Locale.ROOT);
        return REGIONS.contains(value) ? value : null;
    }

    /** A regiao contida na preferencia combinada, ou null. */
    public static String regionOf(String preference) {
        if (preference == null) {
            return null;
        }
        int at = preference.indexOf(REGION_SEPARATOR);
        return at < 0 ? null : preference.substring(at + 1);
    }

    private static String religionOf(String preference) {
        if (preference == null) {
            return null;
        }
        int at = preference.indexOf(REGION_SEPARATOR);
        if (at < 0) {
            return preference;
        }
        return at == 0 ? null : preference.substring(0, at);
    }

    /** O perfil pertence a regiao escolhida (sem regiao escolhida, ou perfil sem marcacao, sempre pertence). */
    public static boolean regionAllows(List<String> regions, String preference) {
        String region = regionOf(preference);
        if (region == null || regions == null || regions.isEmpty()) {
            return true;
        }
        return regions.contains(region);
    }

    /** O perfil e da regiao escolhida (usada so para desempatar a ordem). Sem regiao escolhida, ou sem marcacao, nunca. */
    public static boolean sharesRegion(List<String> regions, String preference) {
        String region = regionOf(preference);
        return region != null && regions != null && regions.contains(region);
    }

    /** Filtro de religiao e de regiao juntos, para personalidades, partidos, ideologias e paises. */
    public static boolean allows(List<String> religions, List<String> regions, String preference) {
        return regionAllows(regions, preference) && allows(religions, preference);
    }

    public static boolean allows(List<String> religions, String preference) {
        preference = religionOf(preference);
        if (religions == null || religions.isEmpty()) {
            return true;
        }
        boolean hasSelectable = religions.stream().anyMatch(SELECTABLE::contains);
        List<String> preferred = preferredReligions(preference);
        if (preferred.contains(OTHER)) {
            // "Outra religiao": quem nao esta ligado a nenhuma religiao selecionavel entra; quem esta so entra
            // se tambem combinar com uma das outras religioes escolhidas junto.
            if (!hasSelectable || religions.contains(OTHER)) {
                return true;
            }
            if (preferred.stream().allMatch(OTHER::equals)) {
                return false;
            }
        }
        boolean matches = religions.stream().anyMatch(preferred::contains);
        if (religions.contains(ONLY)) {
            // ["other", "only"] (ex.: xintoismo): o perfil fica so para quem nao escolheu religiao (ou
            // escolheu "outra religiao", tratado acima) e some para qualquer religiao selecionavel.
            return hasSelectable ? matches : preference == null;
        }
        if (preference == null) {
            return true;
        }
        return matches || !hasSelectable;
    }

    /**
     * O perfil tem uma das religioes escolhidas pelo usuario (usada so para desempatar a ordem; nao filtra nada). Sem
     * preferencia, ou com o perfil sem religiao, nunca "tem a mesma religiao".
     */
    public static boolean sharesReligion(List<String> religions, String preference) {
        preference = religionOf(preference);
        if (religions == null || religions.isEmpty() || preference == null) {
            return false;
        }
        List<String> preferred = preferredReligions(preference);
        return religions.stream().anyMatch(preferred::contains);
    }

    /** As religioes da preferencia (uma ou varias, separadas por virgula), com "christianity" e "islam" expandidos nas denominacoes e vertentes. */
    private static List<String> preferredReligions(String preference) {
        if (preference == null) {
            return List.of();
        }
        List<String> result = new ArrayList<>();
        for (String part : preference.split(",")) {
            String value = part.trim();
            if (LEGACY_CHRISTIANITY.equals(value)) {
                CHRISTIAN.stream().filter(denomination -> !result.contains(denomination)).forEach(result::add);
            } else if (LEGACY_ISLAM.equals(value)) {
                ISLAMIC.stream().filter(branch -> !result.contains(branch)).forEach(result::add);
            } else if (!value.isEmpty() && !result.contains(value)) {
                result.add(value);
            }
        }
        return result;
    }
}
