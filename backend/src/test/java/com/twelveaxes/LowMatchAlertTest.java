package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;

import com.twelveaxes.payment.PaymentGateway.PaidPayment;
import com.twelveaxes.payment.TransactionalMailSender;
import com.twelveaxes.service.IdeologyMatcherService;
import com.twelveaxes.service.LowMatchAlert;
import com.twelveaxes.service.ScoringService;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
class LowMatchAlertTest {
    private static final String URL = "https://12axes.vercel.app/results?est=50&rep=50&pod=50&imi=50&dip=50&int=50"
            + "&eco=50&con=50&com=50&rel=50&mor=50&tec=50";

    @Autowired
    ScoringService scoring;
    @Autowired
    IdeologyMatcherService matcher;

    private final List<String> sent = new ArrayList<>();
    private final TransactionalMailSender mailer = (to, subject, html, text, key) -> sent.add(to + "|" + key + "|" + text);

    private static PaidPayment payment() {
        return new PaidPayment("ref1", "hash", false, "buyer@example.com", URL, "pt");
    }

    @Test
    void alertsBelowThresholdWithoutBuyerData() {
        new LowMatchAlert(scoring, matcher, "alerta@example.com, equipe@example.com", 101).check(mailer, payment(), URL);
        assertThat(sent).hasSize(2);
        assertThat(sent.get(1)).startsWith("equipe@example.com|low-match-ref1-1|");
        assertThat(sent.get(0)).startsWith("alerta@example.com|low-match-ref1-0|").contains(URL).doesNotContain("buyer@");
    }

    @Test
    void silentAboveThresholdOrWithoutRecipient() {
        new LowMatchAlert(scoring, matcher, "alerta@example.com", 0).check(mailer, payment(), URL);
        new LowMatchAlert(scoring, matcher, "", 101).check(mailer, payment(), URL);
        assertThat(sent).isEmpty();
    }
}
