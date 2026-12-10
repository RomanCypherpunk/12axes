package com.twelveaxes.config;

import jakarta.servlet.http.HttpServletRequest;
import java.util.regex.Pattern;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/** Resolve o IP do cliente atras do proxy do Render. */
final class ClientIps {
    private static final Logger LOG = LoggerFactory.getLogger(ClientIps.class);
    private static final Pattern IPV4 = Pattern.compile("^[0-9]{1,3}([.][0-9]{1,3}){3}$");
    private static final Pattern IPV6 = Pattern.compile("^[0-9a-fA-F:.]{2,45}$");
    private static volatile boolean warnedMissingCloudflare;

    private ClientIps() {
    }

    /**
     * O Render fica atras do Cloudflare, que sobrescreve CF-Connecting-IP: o cliente nao consegue forjar.
     * O primeiro salto do X-Forwarded-For, ao contrario, e o que o cliente mandar, entao so serve de
     * reserva (sem o cabecalho do Cloudflare todo mundo cairia no IP do proxy e levaria 429 junto).
     */
    static String of(HttpServletRequest request) {
        String cloudflare = request.getHeader("CF-Connecting-IP");
        if (cloudflare != null && looksLikeIp(cloudflare.trim())) {
            return normalize(cloudflare.trim());
        }
        String forwarded = request.getHeader("X-Forwarded-For");
        if (forwarded == null || forwarded.isBlank()) {
            return normalize(request.getRemoteAddr());
        }
        if (!warnedMissingCloudflare) {
            warnedMissingCloudflare = true;
            LOG.warn("CLIENT_IP_FALLBACK sem CF-Connecting-IP; usando o primeiro X-Forwarded-For (forjavel)");
        }
        return normalize(forwarded.split(",")[0].trim());
    }

    private static boolean looksLikeIp(String value) {
        return IPV4.matcher(value).matches() || (value.indexOf(':') >= 0 && IPV6.matcher(value).matches());
    }

    /** Um usuario de IPv6 controla um /64 inteiro: contar so o endereco deixaria trocar de IP de graca. */
    private static String normalize(String ip) {
        if (ip == null || ip.indexOf(':') < 0 || ip.indexOf('.') >= 0) {
            return ip;
        }
        String[] parts = ip.split(":", -1);
        int doubleColon = ip.indexOf("::");
        if (doubleColon >= 0 && ip.substring(0, doubleColon).split(":", -1).length < 4) {
            int head = doubleColon == 0 ? 0 : ip.substring(0, doubleColon).split(":", -1).length;
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < 4; i++) {
                String group = i < head ? parts[i] : "0";
                sb.append(i == 0 ? "" : ":").append(group.isEmpty() ? "0" : group.toLowerCase());
            }
            return sb + "::/64";
        }
        if (parts.length < 4) {
            return ip;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 4; i++) {
            sb.append(i == 0 ? "" : ":").append(parts[i].isEmpty() ? "0" : parts[i].toLowerCase());
        }
        return sb + "::/64";
    }
}
