package com.twelveaxes.controller;

import com.twelveaxes.model.AxisResult;
import com.twelveaxes.model.PremiumReport;
import com.twelveaxes.model.PremiumRequest;
import com.twelveaxes.model.ReportPreview;
import com.twelveaxes.model.ResultRequest;
import com.twelveaxes.payment.EntitlementToken;
import com.twelveaxes.payment.RefundChecker;
import com.twelveaxes.service.AxisValuesParser;
import com.twelveaxes.service.PremiumReportService;
import com.twelveaxes.service.QuizDataService;
import com.twelveaxes.service.ReligionFilter;
import com.twelveaxes.service.ScoringService;
import jakarta.annotation.PostConstruct;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import java.net.InetAddress;
import java.net.UnknownHostException;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

/**
 * Relatorio Completo (pago). Recebe as mesmas respostas do quiz, recalcula o resultado e so entrega o relatorio a
 * quem tem um token valido para ESSE resultado. Com os pagamentos desligados o endpoint nao existe (404).
 */
@RestController
public class PremiumController {
    private static final Logger LOG = LoggerFactory.getLogger(PremiumController.class);

    /** Reembolso vale por 14 dias (o maior prazo, o da Paddle); um dia de folga para fuso e atraso. Depois disso o gateway nao e mais consultado. */
    private static final Duration REFUND_WINDOW = Duration.ofDays(15);

    private final PremiumReportService premiumReportService;
    private final ScoringService scoringService;
    private final EntitlementToken entitlementToken;
    private final RefundChecker refundChecker;
    private final Clock clock;
    private final boolean paymentsEnabled;
    private final boolean devOpen;

    public PremiumController(
            PremiumReportService premiumReportService,
            ScoringService scoringService,
            EntitlementToken entitlementToken,
            RefundChecker refundChecker,
            Clock clock,
            @Value("${app.payments.enabled:false}") boolean paymentsEnabled,
            @Value("${app.premium.dev-open:false}") boolean devOpen
    ) {
        this.premiumReportService = premiumReportService;
        this.scoringService = scoringService;
        this.entitlementToken = entitlementToken;
        this.refundChecker = refundChecker;
        this.clock = clock;
        this.paymentsEnabled = paymentsEnabled;
        this.devOpen = devOpen;
    }

    @PostConstruct
    void warnIfDevOpen() {
        if (devOpen) {
            LOG.warn("PREMIUM_DEV_OPEN ligado: o relatorio pago abre sem pagamento para chamadas da propria maquina. Nunca ligar em producao.");
        }
    }

    @PostMapping("/api/premium/report")
    public PremiumReport report(
            @Valid @RequestBody PremiumRequest request,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang,
            @RequestParam(required = false) String religion,
            @RequestParam(required = false) String region,
            @RequestHeader(value = "X-Entitlement", required = false) String token,
            HttpServletRequest http
    ) {
        // Modo local: so quem chama do proprio computador, mesmo que a variavel seja esquecida ligada em producao.
        boolean local = devOpen && isLoopback(http.getRemoteAddr());
        if (!local && !paymentsEnabled) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }

        List<Double> values = AxisValuesParser.parse(request.v());
        List<AxisResult> axes = scoringService.scoreFromLeftPercents(values, lang);
        if (!local) {
            authorize(values, token);
        }

        String normalizedReligion = ReligionFilter.normalize(religion, region);
        ResultRequest answers = answersFor(request, values, lang);
        return answers == null
                ? premiumReportService.report(axes, lang, normalizedReligion)
                : premiumReportService.report(answers, lang, normalizedReligion);
    }

    /**
     * As respostas so entram se ainda produzirem exatamente estes 12 valores: o relatorio de um resultado nao mostra o
     * que pesou nas respostas de outro. Quando nao batem, sao ignoradas em vez de recusadas: o navegador guarda o que
     * foi respondido no dia do quiz, e o banco de perguntas muda depois. Recusar trancava quem ja pagou.
     */
    private ResultRequest answersFor(PremiumRequest request, List<Double> values, String lang) {
        if (request.answers() == null || request.answers().isEmpty()) {
            return null;
        }
        ResultRequest answers = new ResultRequest(request.answers(), "short", request.archetype());
        try {
            List<Double> fromAnswers = scoringService.score(answers, lang).stream().map(AxisResult::leftPercent).toList();
            return EntitlementToken.hashOf(fromAnswers).equals(EntitlementToken.hashOf(values)) ? answers : null;
        } catch (ResponseStatusException e) {
            LOG.info("Respostas antigas ignoradas no relatorio: {}", e.getReason());
            return null;
        }
    }

    /**
     * O comecinho do relatorio para o convite da compra (sem token): o eixo mais forte com so o inicio do texto, o lider e o vice do
     * governo ideal e a primeira era da linha do tempo. Existe junto com o relatorio, so com a venda ligada; o que e pago (texto
     * inteiro, respostas, as outras secoes) so sai em {@link #report}.
     */
    @PostMapping("/api/premium/preview")
    public ReportPreview preview(
            @Valid @RequestBody PremiumRequest request,
            @RequestParam(defaultValue = QuizDataService.LANG_PT) String lang,
            @RequestParam(required = false) String religion,
            @RequestParam(required = false) String region
    ) {
        if (!paymentsEnabled) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND);
        }
        List<AxisResult> axes = scoringService.scoreFromLeftPercents(AxisValuesParser.parse(request.v()), lang);
        return premiumReportService.preview(axes, lang, ReligionFilter.normalize(religion, region));
    }

    private void authorize(List<Double> values, String token) {
        String vectorHash = EntitlementToken.hashOf(values);
        EntitlementToken.Claims claims = entitlementToken.verify(token, vectorHash)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.FORBIDDEN, "Acesso ao relatorio nao liberado para este resultado"));
        boolean gift = PaymentController.GIFT_REF.equals(claims.paymentRef());
        if (!gift && Duration.between(claims.issuedAt(), Instant.now(clock)).compareTo(REFUND_WINDOW) < 0 && wasRefunded(claims.paymentRef())) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Pagamento reembolsado");
        }
    }

    // A Stripe fora do ar nao pode trancar quem pagou: na duvida, o relatorio sai e a falha fica registrada.
    private boolean wasRefunded(String paymentRef) {
        try {
            return refundChecker.isRefunded(paymentRef);
        } catch (RuntimeException e) {
            LOG.warn("Nao foi possivel conferir o reembolso de {}: {}", paymentRef, e.toString());
            return false;
        }
    }

    private static boolean isLoopback(String remoteAddr) {
        if (remoteAddr == null) {
            return false;
        }
        try {
            return InetAddress.getByName(remoteAddr).isLoopbackAddress();
        } catch (UnknownHostException e) {
            return false;
        }
    }
}
