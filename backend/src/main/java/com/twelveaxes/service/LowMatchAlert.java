package com.twelveaxes.service;

import com.twelveaxes.model.IdeologyMatch;
import com.twelveaxes.payment.PaymentGateway.PaidPayment;
import com.twelveaxes.payment.TransactionalMailSender;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Avisa a equipe quando o resultado de um comprador fica longe de todas as ideologias do catalogo (a melhor compatibilidade abaixo
 * de {@code app.alerts.low-match-threshold}), para avaliar se falta uma ideologia. Vai para {@code app.mail.alert-to}; sem
 * destinatario, nao faz nada. O aviso nao leva o e-mail do comprador nem o acesso ao relatorio, e nunca derruba o webhook.
 */
@Service
public class LowMatchAlert {
    private static final Logger LOG = LoggerFactory.getLogger(LowMatchAlert.class);
    private static final List<String> AXIS_KEYS =
            List.of("est", "rep", "pod", "imi", "dip", "int", "eco", "con", "com", "rel", "mor", "tec");

    private final ScoringService scoringService;
    private final IdeologyMatcherService ideologyMatcher;
    private final List<String> recipients;
    private final double threshold;

    public LowMatchAlert(
            ScoringService scoringService,
            IdeologyMatcherService ideologyMatcher,
            @Value("${app.mail.alert-to:}") String recipient,
            @Value("${app.alerts.low-match-threshold:88}") double threshold
    ) {
        this.scoringService = scoringService;
        this.ideologyMatcher = ideologyMatcher;
        this.recipients = Arrays.stream(recipient.split(",")).map(String::trim).filter(to -> !to.isEmpty()).toList();
        this.threshold = threshold;
    }

    /** {@code resultUrl}: o endereco do resultado ja validado, sem o acesso. */
    public void check(TransactionalMailSender mailer, PaidPayment payment, String resultUrl) {
        if (recipients.isEmpty()) {
            return;
        }
        try {
            Map<String, String> query = queryOf(resultUrl);
            if (!query.keySet().containsAll(AXIS_KEYS)) {
                LOG.info("Alerta de compatibilidade: pagamento {} sem os 12 eixos no endereco", payment.paymentRef());
                return;
            }
            List<Double> values = AxisValuesParser.parse(AXIS_KEYS.stream().map(query::get).collect(Collectors.joining(",")));
            List<IdeologyMatch> matches = ideologyMatcher.findMatches(
                    scoringService.scoreFromLeftPercents(values, QuizDataService.LANG_PT), QuizDataService.LANG_PT,
                    ReligionFilter.normalize(query.get("religion"), query.get("region")));
            if (matches.isEmpty() || matches.get(0).compatibility() >= threshold) {
                return;
            }
            String ranking = matches.stream()
                    .limit(3)
                    .map(match -> String.format(Locale.ROOT, "%s: %.1f%%", match.name(), match.compatibility()))
                    .collect(Collectors.joining("\n"));
            String text = "Um comprador ficou abaixo de " + String.format(Locale.ROOT, "%.0f", threshold)
                    + "% com todas as ideologias. Vale revisar se falta uma no catalogo.\n\n"
                    + ranking + "\n\n"
                    + "Resultado: " + resultUrl + "\n"
                    + "Pagamento: " + payment.paymentRef() + "\n";
            String subject = String.format(Locale.ROOT, "[12 Axes] Compatibilidade baixa: %.1f%%", matches.get(0).compatibility());
            String html = "<pre style=\"font-family:Arial,sans-serif;white-space:pre-wrap\">"
                    + text.replace("&", "&amp;").replace("<", "&lt;") + "</pre>";
            // Um envio por destinatario, cada um com a sua chave: a falha de um endereco nao segura os outros.
            for (int i = 0; i < recipients.size(); i++) {
                try {
                    mailer.send(recipients.get(i), subject, html, text, "low-match-" + payment.paymentRef() + "-" + i);
                } catch (RuntimeException e) {
                    LOG.warn("Alerta de compatibilidade: falha no envio do pagamento {}: {}", payment.paymentRef(), e.getMessage());
                }
            }
        } catch (RuntimeException e) {
            LOG.warn("Alerta de compatibilidade: falha no pagamento {}: {}", payment.paymentRef(), e.getMessage());
        }
    }

    private static Map<String, String> queryOf(String url) {
        Map<String, String> query = new HashMap<>();
        int start = url.indexOf('?');
        if (start < 0) {
            return query;
        }
        for (String part : url.substring(start + 1).split("&")) {
            String[] pair = part.split("=", 2);
            if (pair.length == 2) {
                query.put(pair[0], URLDecoder.decode(pair[1], StandardCharsets.UTF_8));
            }
        }
        return query;
    }
}
