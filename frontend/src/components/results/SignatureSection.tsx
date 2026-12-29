import { useState, type ReactNode } from 'react';
import { t } from '../../i18n';
import type { Axis, AxisOutlier, AxisResult, AxisTension } from '../../types/quiz';
import { InfoSheet } from './InfoSheet';

interface SignatureSectionProps {
  unusual: AxisOutlier;
  common: AxisOutlier;
  tension: AxisTension | null;
  axes: Axis[];
  results: Map<string, AxisResult>;
  /** O "+N" da tensão vira botão que abre a lista completa (só na página de resultados). */
  expandableTension?: boolean;
}

// Onde o perfil destoa do catalogo e onde ele se confunde com a media.
// A regua mostra a distancia — que e o proprio dado — em vez de so citar o numero.
export function SignatureSection({ unusual, common, tension, results, expandableTension = false }: SignatureSectionProps) {
  return (
    <section className="e-sig" id="assinatura">
      <div className="e-sig-head">
        <h2>{t.signatureTitle}</h2>
        <p aria-hidden="true">
          <span>
            <i className="e-sig-you" />
            {t.signatureYou}
          </span>
          <span>
            <i className="e-sig-median" />
            {t.signatureMedian}
          </span>
        </p>
      </div>
      <OutlierRow outlier={unusual} text={highlight(unusualLead(unusual), unusual.balanced ? null : `${Math.round(unusual.abovePercent)}%`)} results={results} />
      <OutlierRow outlier={common} text={t.signatureCommonLead(common.label)} results={results} />
      {tension && <TensionRow tension={tension} expandable={expandableTension} />}
    </section>
  );
}

// A combinacao de eixos que contraria o padrao do catalogo. Nem todo perfil tem
// uma: centristas e moderados nao pendem o bastante para contrariar nada.
function TensionRow({ tension, expandable }: { tension: AxisTension; expandable: boolean }) {
  const [open, setOpen] = useState(false);
  const matches = tension.matches ?? [];
  const canOpen = expandable && matches.length > tension.examples.length;
  const unique = tension.matchingIdeologies === 0;
  const hidden = tension.matchingIdeologies - tension.examples.length;

  const sentence = unique ? t.tensionSentenceUnique(tension.firstPole, tension.secondPole) : t.tensionSentence(tension.matchingIdeologies, tension.firstPole, tension.secondPole);

  return (
    <article className="e-sig-row">
      <p>{highlight(sentence, unique ? null : String(tension.matchingIdeologies))}</p>
      {tension.examples.length > 0 && (
        <p className="e-sig-names">
          {tension.examples.join(', ')}
          {hidden > 0 &&
            (canOpen ? (
              <>
                {' '}
                <button type="button" aria-haspopup="dialog" aria-label={`+${hidden}. ${sentence}`} onClick={() => setOpen(true)}>
                  +{hidden}
                </button>
              </>
            ) : (
              ` +${hidden}`
            ))}
        </p>
      )}
      {open && (
        <InfoSheet titleId="tension-sheet-title" className="e-tension-sheet" onClose={() => setOpen(false)}>
          <span className="e-tag">{t.tensionLabel}</span>
          <h3 id="tension-sheet-title">{`${tension.firstPole} + ${tension.secondPole}`}</h3>
          <p>{sentence}</p>
          <ul>
            {[...matches].sort((a, b) => a.localeCompare(b)).map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </InfoSheet>
      )}
    </article>
  );
}

// Quem esta na faixa neutra nao pende para polo nenhum: dizer "voce e mais
// democracia" seria arbitrario. Nesse caso o texto compara o centro do usuario
// com a inclinacao do catalogo, que e o que de fato o distingue.
export function unusualLead(outlier: AxisOutlier): string {
  if (outlier.balanced) {
    return t.signatureUnusualLeadBalanced(outlier.label, outlier.abovePole, outlier.abovePercent);
  }
  // "mais que 100% das ideologias" soa errado: no extremo do catalogo a frase
  // vira uma afirmacao direta.
  if (outlier.abovePercent >= 99.5) {
    return t.signatureUnusualLeadMax(outlier.abovePole);
  }
  return t.signatureUnusualLead(outlier.abovePole, outlier.abovePercent);
}

export function commonNote(outlier: AxisOutlier): string {
  if (outlier.balanced) {
    return t.signatureCommonNoteBalanced(outlier.label);
  }
  return t.signatureCommonNote(outlier.dominantPole ?? outlier.abovePole);
}

/** Frase à esquerda e régua à direita: a distância entre você e a mediana é o próprio dado. */
function OutlierRow({ outlier, text, results }: { outlier: AxisOutlier; text: ReactNode; results: Map<string, AxisResult> }) {
  // A regua usa a escala real do eixo (0-100). O backend manda a escala como % do polo ESQUERDO; a regua tem o polo
  // esquerdo na ponta esquerda, entao a posicao visual e o complemento.
  const axisResult = results.get(outlier.axisId);
  const median = clamp(100 - outlier.catalogMedian);
  const you = clamp(100 - outlier.userPercent);

  return (
    <article className="e-sig-row">
      <p>{text}</p>
      <div>
        <div className="e-sig-bar" aria-hidden="true">
          <b style={{ left: `${Math.min(median, you)}%`, width: `${Math.abs(you - median)}%` }} />
          <i className="e-sig-median" style={{ left: `${median}%` }} />
          <i className="e-sig-you" style={{ left: `${you}%` }} />
        </div>
        {axisResult && (
          <div className="e-sig-poles">
            <span>{axisResult.leftPole}</span>
            <span>{axisResult.rightPole}</span>
          </div>
        )}
      </div>
    </article>
  );
}

/** O trecho (porcentagem ou contagem) em negrito; sem ele na frase, o texto fica como está. */
function highlight(text: string, part: string | null): ReactNode {
  const at = part ? text.indexOf(part) : -1;
  if (!part || at < 0) return text;
  return (
    <>
      {text.slice(0, at)}
      <b>{part}</b>
      {text.slice(at + part.length)}
    </>
  );
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}
