package com.twelveaxes;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.twelveaxes.service.EraResolver;
import com.twelveaxes.service.YearText;
import java.util.List;
import org.junit.jupiter.api.Test;

class YearTextTest {

    @Test
    void translatesEraMarksAndKeepsPortuguese() {
        assertEquals("63 BC–14 AD", YearText.localize("63 a.C.–14 d.C.", "en"));
        assertEquals("公元前384–322", YearText.localize("384–322 a.C.", "zh"));
        assertEquals("384–322 a.C.", YearText.localize("384–322 a.C.", "pt"));
    }

    @Test
    void reconvertsTextAlreadyLocalizedToEnglish() {
        assertEquals("前369頃–286頃", YearText.localize("c. 369–c. 286 BC", "ja"));
        assertEquals("369–286 v. Chr.", YearText.localize("369–286 BC", "de"));
        assertEquals("5世紀–524頃", YearText.localize("5th century–c. 524", "ja"));
    }

    @Test
    void localizedYearsAreStillReadByTheTimeline() {
        for (String lang : List.of("pt", "en", "es", "de", "it", "ru", "fr", "zh", "hi", "ja")) {
            assertEquals(-322, EraResolver.yearOfDeath(YearText.localize("384–322 a.C.", lang)), lang);
            assertEquals(14, EraResolver.yearOfDeath(YearText.localize("63 a.C.–14 d.C.", lang)), lang);
            assertEquals(-509, EraResolver.startYear(YearText.localize("509–27 a.C.", lang)).orElseThrow(), lang);
        }
    }
}
