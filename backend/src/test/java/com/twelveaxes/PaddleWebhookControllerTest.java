package com.twelveaxes;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.twelveaxes.payment.MailSendException;
import com.twelveaxes.payment.PaymentGateway;
import com.twelveaxes.payment.TransactionalMailSender;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HexFormat;
import java.util.List;
import java.util.Optional;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.TestConfiguration;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.Primary;
import org.springframework.http.MediaType;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

/** O aviso de pagamento da Paddle: confere a assinatura, reconsulta a transacao e manda o e-mail com o acesso. */
@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {
        "app.payments.enabled=true",
        "app.payments.entitlement-secret=0123456789abcdef0123456789abcdef",
        "app.payments.paddle-webhook-secret=pdl_ntfset_teste",
        "app.origin-enforcement=true"
})
@Import(PaddleWebhookControllerTest.Doubles.class)
class PaddleWebhookControllerTest {
    private static final String SECRET = "pdl_ntfset_teste";
    private static final String TXN = "txn_01abcdefghijklmnopqrstuvwx";
    private static final String HASH = "18d01bba7aa7c961b486b74323df99109415dcc72a22ab6fab349e49f3ac102b";
    private static final String RESULT_URL = "http://localhost:5173/en/results?est=50&rep=85";

    static class FakeGateway implements PaymentGateway {
        PaidPayment payment;
        String buyerEmail;
        final List<String> lookups = new ArrayList<>();

        @Override
        public CheckoutSession create(String amount, String currency, String nonce, String vectorHash, String returnUrl, String lang) {
            throw new UnsupportedOperationException();
        }

        @Override
        public Optional<PaidPayment> findBySession(String sessionId) {
            return Optional.empty();
        }

        @Override
        public Optional<PaidPayment> findByNonce(String nonce) {
            lookups.add(nonce);
            return Optional.ofNullable(payment);
        }

        @Override
        public Optional<String> findBuyerEmail(String paymentRef) {
            return Optional.ofNullable(buyerEmail);
        }

        @Override
        public boolean isRefunded(String paymentRef) {
            return false;
        }
    }

    static class FakeMailer implements TransactionalMailSender {
        final List<String> sent = new ArrayList<>();
        boolean failing;

        @Override
        public void send(String to, String subject, String html, String text, String idempotencyKey) {
            if (failing) {
                throw new MailSendException("Resend fora do ar", new RuntimeException("boom"));
            }
            sent.add(to + "|" + subject + "|" + idempotencyKey);
        }
    }

    static final FakeGateway GATEWAY = new FakeGateway();
    static final FakeMailer MAILER = new FakeMailer();

    @TestConfiguration
    static class Doubles {
        @Bean
        @Primary
        PaymentGateway fakeGateway() {
            return GATEWAY;
        }

        @Bean
        @Primary
        TransactionalMailSender fakeMailer() {
            return MAILER;
        }
    }

    @Autowired
    private MockMvc mockMvc;

    @BeforeEach
    void reset() {
        GATEWAY.payment = new PaymentGateway.PaidPayment(TXN, HASH, false, null, RESULT_URL, "en");
        GATEWAY.buyerEmail = "buyer@example.com";
        GATEWAY.lookups.clear();
        MAILER.sent.clear();
        MAILER.failing = false;
    }

    private static String body(String eventType) {
        return "{\"event_type\":\"" + eventType + "\",\"data\":{\"id\":\"" + TXN + "\",\"custom_data\":{\"vector_hash\":\"" + HASH + "\"}}}";
    }

    private static String sign(String secret, long timestamp, String body) throws Exception {
        Mac mac = Mac.getInstance("HmacSHA256");
        mac.init(new SecretKeySpec(secret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
        return "ts=" + timestamp + ";h1=" + HexFormat.of().formatHex(mac.doFinal((timestamp + ":" + body).getBytes(StandardCharsets.UTF_8)));
    }

    private org.springframework.test.web.servlet.ResultActions call(String signature, String body) throws Exception {
        var request = post("/api/webhooks/paddle").contentType(MediaType.APPLICATION_JSON).content(body);
        if (signature != null) {
            request = request.header("Paddle-Signature", signature);
        }
        return mockMvc.perform(request);
    }

    private org.springframework.test.web.servlet.ResultActions callSigned(String body) throws Exception {
        return call(sign(SECRET, Instant.now().getEpochSecond(), body), body);
    }

    @Test
    void aCompletedTransactionMailsTheEmailPaddleKnows() throws Exception {
        callSigned(body("transaction.completed")).andExpect(status().isOk());
        assertThat(MAILER.sent).containsExactly("buyer@example.com|Your full 12 Axes report|paddle-" + TXN);
    }

    @Test
    void theEmailTypedOnTheSiteWinsOverPaddles() throws Exception {
        GATEWAY.payment = new PaymentGateway.PaidPayment(TXN, HASH, false, "site@example.com", RESULT_URL, "en");
        callSigned(body("transaction.completed")).andExpect(status().isOk());
        assertThat(MAILER.sent).singleElement().asString().startsWith("site@example.com|");
    }

    @Test
    void aBadMissingOrOldSignatureIsRefused() throws Exception {
        String body = body("transaction.completed");
        long now = Instant.now().getEpochSecond();
        call(null, body).andExpect(status().isUnauthorized());
        call(sign("outro", now, body), body).andExpect(status().isUnauthorized());
        call(sign(SECRET, now, body + " "), body).andExpect(status().isUnauthorized());
        call(sign(SECRET, now - 4 * 86_400, body), body).andExpect(status().isUnauthorized());
        assertThat(GATEWAY.lookups).isEmpty();
        assertThat(MAILER.sent).isEmpty();
    }

    @Test
    void otherEventsAreAcknowledgedAndIgnored() throws Exception {
        callSigned(body("transaction.created")).andExpect(status().isOk());
        assertThat(GATEWAY.lookups).isEmpty();
        assertThat(MAILER.sent).isEmpty();
    }

    @Test
    void anUnconfirmedPaymentOrAMailFailureAsksForARetry() throws Exception {
        GATEWAY.payment = null;
        callSigned(body("transaction.completed")).andExpect(status().isServiceUnavailable());
        reset();
        MAILER.failing = true;
        callSigned(body("transaction.completed")).andExpect(status().isBadGateway());
    }

    @Test
    void aResultAddressOutsideTheSiteIsNeverMailed() throws Exception {
        GATEWAY.payment = new PaymentGateway.PaidPayment(TXN, HASH, false, null, "https://evil.example/results?est=1", "en");
        callSigned(body("transaction.completed")).andExpect(status().isOk());
        assertThat(MAILER.sent).isEmpty();
    }
}
