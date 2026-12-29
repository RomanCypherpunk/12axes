package com.twelveaxes.service;

import java.util.Map;
import java.util.regex.Pattern;

/**
 * Passa para o idioma do site os trechos em portugues de {@code lifespan} e {@code period}
 * ("a.C.", "d.C.", "presente"). Texto ja traduzido passa intacto. Espelho de
 * frontend/scripts/year-text.mjs.
 */
public final class YearText {

    private record Words(String bc, String ad, String present, String circa, String paris, String mazdak) {
    }

    private static final Map<String, Words> WORDS = Map.of(
            "en", new Words("BC", "AD", "present", "c.", "March–May 1871", "5th century–c. 524"),
            "es", new Words("a. C.", "d. C.", "", "c.", "marzo–mayo de 1871", "siglo V–c. 524"),
            "de", new Words("v. Chr.", "n. Chr.", "heute", "c.", "März–Mai 1871", "5. Jh.–c. 524"),
            "it", new Words("a.C.", "d.C.", "oggi", "c.", "marzo–maggio 1871", "V secolo–c. 524"),
            "ru", new Words("до н. э.", "н. э.", "н. в.", "ок.", "март–май 1871", "V век–ок. 524"),
            "fr", new Words("av. J.-C.", "apr. J.-C.", "", "v.", "mars–mai 1871", "Ve siècle–v. 524"),
            "zh", new Words("公元前", "公元", "至今", "约", "1871年3月–5月", "5世纪–约524"),
            "hi", new Words("ई.पू.", "ई.", "वर्तमान", "लगभग", "मार्च–मई 1871", "5वीं सदी–लगभग 524"),
            "ja", new Words("前", "後", "現在", "頃", "1871年3月–5月", "5世紀–524頃"));

    private static final Pattern ZH_YEAR = Pattern.compile("([\\d/]+) ([ad])\\.C\\.");

    private static final Pattern EN_BC = Pattern.compile("\\bBCE?\\b");
    private static final Pattern EN_AD = Pattern.compile("\\b(?:AD|CE)\\b");
    private static final Pattern JA_CIRCA = Pattern.compile("c\\. ([前後]?[\\d/]+)");

    private YearText() {
    }

    public static String localize(String text, String lang) {
        Words words = WORDS.get(lang);
        if (words == null || text == null) {
            return text;
        }
        if (text.equals("março–maio de 1871")) {
            return words.paris();
        }
        if (!lang.equals("en")) {
            // Sem tradução no idioma, o texto herdado vem já em inglês: volta para as marcas de origem antes de converter.
            if (text.equals("5th century–c. 524")) return words.mazdak();
            text = EN_AD.matcher(EN_BC.matcher(text).replaceAll("a.C.")).replaceAll("d.C.").replaceAll("\\bpresent\\b", "presente");
        }
        if (text.startsWith("séc. V")) {
            return words.mazdak();
        }
        String result = text.replace("presente", words.present());
        if (lang.equals("zh") || lang.equals("ja")) {
            // Em chines e japones a marca vem antes do ano; num intervalo so a.C., uma vez no comeco.
            boolean onlyOneMark = result.endsWith(" a.C.") && result.indexOf("a.C.") == result.lastIndexOf("a.C.")
                    && !result.contains("d.C.");
            result = onlyOneMark
                    ? words.bc() + result.substring(0, result.length() - " a.C.".length())
                    : ZH_YEAR.matcher(result).replaceAll(m -> (m.group(2).equals("a") ? words.bc() : words.ad()) + m.group(1));
            // Em japones o "cerca de" vem depois do ano.
            return lang.equals("ja")
                    ? JA_CIRCA.matcher(result).replaceAll(m -> m.group(1) + words.circa())
                    : result.replace("c. ", words.circa());
        }
        return result.replace("a.C.", words.bc()).replace("d.C.", words.ad()).replace("c. ", words.circa() + " ");
    }
}
