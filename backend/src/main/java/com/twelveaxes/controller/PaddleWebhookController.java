package com.twelveaxes.controller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.twelveaxes.payment.AccessEmail;
import com.twelveaxes.payment.EntitlementToken;
import com.twelveaxes.payment.MailSendException;
import com.twelveaxes.payment.PaymentGateway;
import com.twelveaxes.payment.PaymentGateway.PaidPayment;
import com.twelveaxes.payment.PaymentGatewayException;
import com.twelveaxes.payment.TransactionalMailSender;
import com.twelveaxes.service.LowMatchAlert;
import java.net.URI;
import java.net.URISyntaxException;
import java.nio.charset.StandardCharsets;
import java.security.GeneralSecurityException;
import java.security.MessageDigest;
import java.time.Clock;
import java.time.Duration;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HexFormat;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.Set;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RestController;

/**
 * Aviso de pagamento da Paddle ({@code transaction.completed}): confere a assinatura, reconsulta a transacao e manda o
 * e-mail com o acesso ao relatorio. Do corpo do aviso so se usa o numero da transacao; o resto vem da API da Paddle.
 * Qualquer resposta diferente de 2xx faz a Paddle repetir o aviso, entao erro passageiro devolve 5xx e o que nunca vai
 * dar certo devolve 200. O envio repetido e contido pela chave de idempotencia do Resend.
 */
@RestController
public class PaddleWebhookController {
    private static final Logger LOG = LoggerFactory.getLogger(PaddleWebhookController.class);
    private static final String EVENT_COMPLETED = "transaction.completed";
    private static final Pattern TRANSACTION_ID = Pattern.compile("txn_[a-z0-9]{20,40}");
    private static final String HMAC = "HmacSHA256";
    // A Paddle repete avisos por cerca de 2 dias e nao documenta se cada tentativa e assinada de novo: uma janela curta
    // poderia recusar repeticoes legitimas. Reenviar um aviso antigo so reenvia o e-mail ao proprio comprador.
    private static final Duration MAX_SIGNATURE_AGE = Duration.ofDays(3);

    private final ObjectProvider<PaymentGateway> gatewayProvider;
    private final ObjectProvider<TransactionalMailSender> mailProvider;
    private final EntitlementToken entitlementToken;
    private final LowMatchAlert lowMatchAlert;
    private final Clock clock;
    private final ObjectMapper json = new ObjectMapper();
    private final boolean paymentsEnabled;
    private final byte[] webhookSecret;
    private final Duration tokenValidity;
    private final Set<String> allowedOrigins;

    public PaddleWebhookController(
            ObjectProvider<PaymentGateway> gatewayProvider,
            ObjectProvider<TransactionalMailSender> mailProvider,
            EntitlementToken entitlementToken,
            LowMatchAlert lowMatchAlert,
            Clock clock,
            @Value("${app.payments.enabled:false}") boolean paymentsEnabled,
            @Value("${app.payments.paddle-webhook-secret:}") String webhookSecret,
            @Value("${app.payments.token-valid-days:365}") long tokenValidDays,
            @Value("${app.frontend-origins}") String origins
    ) {
        this.gatewayProvider = gatewayProvider;
        this.mailProvider = mailProvider;
        this.entitlementToken = entitlementToken;
        this.lowMatchAlert = lowMatchAlert;
        this.clock = clock;
        this.paymentsEnabled = paymentsEnabled;
        this.webhookSecret = webhookSecret == null ? new byte[0] : webhookSecret.trim().getBytes(StandardCharsets.UTF_8);
        this.tokenValidity = Duration.ofDays(tokenValidDays);
        this.allowedOrigins = Arrays.stream(origins.split(","))
                .map(String::trim)
                .filter(origin -> !origin.isBlank())
                .map(PaddleWebhookController::normalizeOrigin)
                .collect(Collectors.toUnmodifiableSet());
    }

    @PostMapping("/api/webhooks/paddle")
    public ResponseEntity<Void> paddle(
            @RequestHeader(name = "Paddle-Signature", required = false) String signature,
            @RequestBody byte[] body
    ) {
        // Sem segredo configurado (ou com os pagamentos desligados) o endpoint nao existe.
        if (!paymentsEnabled || webhookSecret.length == 0) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        if (!signedByPaddle(signature, body)) {
            LOG.warn("Webhook da Paddle recusado: assinatura invalida");
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        JsonNode event;
        try {
            event = json.readTree(new String(body, StandardCharsets.UTF_8));
        } catch (JsonProcessingException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
        if (!EVENT_COMPLETED.equals(event.path("event_type").asText())) {
            return ResponseEntity.ok().build();
        }
        String transactionId = event.path("data").path("id").asText("");
        // Sem os dados que este site grava na compra, a transacao e de outro produto da mesma conta.
        if (!TRANSACTION_ID.matcher(transactionId).matches()
                || event.path("data").path("custom_data").path("vector_hash").asText("").isBlank()) {
            LOG.info("Webhook da Paddle ignorado: transacao que nao e deste site");
            return ResponseEntity.ok().build();
        }

        PaymentGateway gateway = gatewayProvider.getIfAvailable();
        TransactionalMailSender mailer = mailProvider.getIfAvailable();
        if (gateway == null || mailer == null) {
            LOG.warn("Webhook da Paddle: pagamento ou e-mail nao configurado (PADDLE_*, RESEND_API_KEY e MAIL_FROM)");
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).build();
        }

        PaidPayment payment;
        String email;
        try {
            Optional<PaidPayment> found = gateway.findByNonce(transactionId);
            if (found.isEmpty() || found.get().pending()) {
                LOG.info("Webhook da Paddle: pagamento {} ainda nao confirmado na API, pedindo nova tentativa", transactionId);
                return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).build();
            }
            payment = found.get();
            email = payment.email() != null && !payment.email().isBlank()
                    ? payment.email()
                    : gateway.findBuyerEmail(payment.paymentRef()).orElse(null);
        } catch (PaymentGatewayException e) {
            LOG.warn("Webhook da Paddle: falha ao consultar o pagamento {}: {}", transactionId, e.getMessage());
            return ResponseEntity.status(HttpStatus.SERVICE_UNAVAILABLE).build();
        }

        if (email == null || email.isBlank()) {
            LOG.warn("Webhook da Paddle: pagamento {} sem e-mail, nada a enviar", payment.paymentRef());
            return ResponseEntity.ok().build();
        }
        Optional<String> resultUrl = allowedResultUrl(payment.returnUrl());
        if (resultUrl.isEmpty() || payment.vectorHash().isBlank()) {
            LOG.warn("Webhook da Paddle: pagamento {} sem endereco de resultado valido, nada a enviar", payment.paymentRef());
            return ResponseEntity.ok().build();
        }

        String token = entitlementToken.issue(payment.vectorHash(), payment.paymentRef(), tokenValidity);
        String link = AccessEmail.link(resultUrl.get(), token);
        try {
            mailer.send(email.trim(), AccessEmail.subject(payment.lang()), AccessEmail.html(payment.lang(), link),
                    AccessEmail.text(payment.lang(), link), "paddle-" + payment.paymentRef());
        } catch (MailSendException e) {
            LOG.warn("Webhook da Paddle: falha ao enviar o e-mail do pagamento {}: {}", payment.paymentRef(), e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY).build();
        }
        LOG.info("E-mail de acesso enviado para o pagamento {}", payment.paymentRef());
        lowMatchAlert.check(mailer, payment, resultUrl.get());
        return ResponseEntity.ok().build();
    }

    // Cabecalho "ts=<segundos>;h1=<hex>" (pode haver mais de um h1 durante a troca da chave). Assina-se "ts:corpo".
    private boolean signedByPaddle(String header, byte[] body) {
        if (header == null) {
            return false;
        }
        String timestamp = null;
        List<String> signatures = new ArrayList<>();
        for (String part : header.split(";")) {
            String[] pair = part.split("=", 2);
            if (pair.length != 2) {
                continue;
            }
            if ("ts".equals(pair[0].trim())) {
                timestamp = pair[1].trim();
            } else if ("h1".equals(pair[0].trim())) {
                signatures.add(pair[1].trim());
            }
        }
        if (timestamp == null || !timestamp.matches("\\d{1,12}")
                || Math.abs(clock.instant().getEpochSecond() - Long.parseLong(timestamp)) > MAX_SIGNATURE_AGE.toSeconds()) {
            return false;
        }
        try {
            Mac mac = Mac.getInstance(HMAC);
            mac.init(new SecretKeySpec(webhookSecret, HMAC));
            mac.update((timestamp + ":").getBytes(StandardCharsets.UTF_8));
            byte[] expected = HexFormat.of().formatHex(mac.doFinal(body)).getBytes(StandardCharsets.UTF_8);
            return signatures.stream().anyMatch(given -> MessageDigest.isEqual(expected, given.getBytes(StandardCharsets.UTF_8)));
        } catch (GeneralSecurityException e) {
            throw new IllegalStateException(e);
        }
    }

    // O endereco vem do custom_data que este servidor gravou, mas so segue para o e-mail se ainda for do proprio site e sem fragmento.
    private Optional<String> allowedResultUrl(String returnUrl) {
        if (returnUrl == null || returnUrl.isBlank()) {
            return Optional.empty();
        }
        try {
            URI uri = new URI(returnUrl.trim());
            boolean hasHost = uri.getScheme() != null && uri.getHost() != null;
            String origin = hasHost ? uri.getScheme() + "://" + uri.getHost() + (uri.getPort() == -1 ? "" : ":" + uri.getPort()) : "";
            if (!hasHost || uri.getFragment() != null || !allowedOrigins.contains(normalizeOrigin(origin))) {
                return Optional.empty();
            }
            return Optional.of(uri.toString());
        } catch (URISyntaxException e) {
            return Optional.empty();
        }
    }

    private static String normalizeOrigin(String origin) {
        String lower = origin.toLowerCase(Locale.ROOT);
        return lower.endsWith("/") ? lower.substring(0, lower.length() - 1) : lower;
    }
}
