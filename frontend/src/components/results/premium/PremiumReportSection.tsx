import { Fragment, useEffect, useState, type ReactNode } from 'react';
import { fetchPremiumReport } from '../../../services/premiumApi';
import { ApiError } from '../../../services/quizApi';
import type { Axis, AxisResult, PersonalityMatch, PremiumReport } from '../../../types/quiz';
import type { SavedAnswers } from '../../../utils/quizProgress';
import { applyGovernmentSwaps, type GovernmentPicks, type GovernmentSwaps } from '../../../utils/governmentSwaps';
import type { SeatKey } from './GovernmentPanel';
import { premiumPanels } from './PremiumPanels';
import { SaveAccessLink } from './SaveAccessLink';
import { P } from './premiumText';
import { applyTimelineSwaps, type ProfileSwaps } from '../../../utils/profileSwaps';

interface Props {
  /** Os 12 valores do resultado (% do polo esquerdo, na ordem dos eixos): é o que o relatório e o acesso identificam. */
  vector: number[];
  /** Respostas deste resultado, quando este navegador as tem: só acrescentam o que mais pesou em cada eixo. */
  answers: Pick<SavedAnswers, 'variant' | 'answers' | 'archetypeChoices'> | null;
  /** Token de acesso; nulo no modo de desenvolvimento local, que abre sem pagamento. */
  token: string | null;
  religion: string | null;
  axes: Axis[];
  results: Map<string, AxisResult>;
  devOpen?: boolean;
  /** Entrega o relatório quando carrega (e null enquanto carrega de novo): a aba "Área de atuação" e o botão de exportar a planilha ficam fora desta seção. */
  onReport?: (report: PremiumReport | null) => void;
  /** O servidor recusou o token (pagamento reembolsado, por exemplo): quem chamou volta ao convite. */
  onDenied?: () => void;
  /** O botão de compartilhar o cartão de cada seção que tem um (governo, linha do tempo e países para viver). */
  shareButton?: (kind: 'government' | 'areas' | 'timeline' | 'living') => ReactNode;
  /** As trocas do governo ideal feitas pelo usuário e como trocar (ou voltar à sugestão, com null). */
  governmentSwaps?: GovernmentSwaps;
  /** Quem o usuário achou na busca, para o cargo trocado por alguém fora das sugestões. */
  governmentPicks?: GovernmentPicks;
  onGovernmentSwap?: (seatKey: SeatKey, personalityId: string | null, found?: PersonalityMatch, others?: Record<string, string>) => void;
  /** As trocas da linha do tempo e como trocar (ou voltar à sugestão, com null). */
  profileSwaps?: ProfileSwaps;
  onProfileSwap?: (key: string, id: string | null) => void;
}

type State = { status: 'loading' } | { status: 'error' } | { status: 'ready'; report: PremiumReport };

/** Conteúdo do Relatório Completo: carrega do endpoint protegido e mostra as seções pagas. */
export default function PremiumReportSection({ vector, answers, token, religion, axes, results, devOpen = false, onReport, onDenied, shareButton, governmentSwaps, governmentPicks, onGovernmentSwap, profileSwaps, onProfileSwap }: Props) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading' });
    onReport?.(null);
    fetchPremiumReport(vector, answers, token, religion)
      .then((report) => {
        if (cancelled) return;
        setState({ status: 'ready', report });
        onReport?.(report);
      })
      .catch((error: unknown) => {
        if (cancelled) return;
        if (error instanceof ApiError && error.status === 403) {
          onDenied?.();
          return;
        }
        setState({ status: 'error' });
      });
    return () => {
      cancelled = true;
    };
    // onReport é um setState estável do pai: não precisa refazer a busca quando muda.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vector, answers, token, religion, attempt]);

  if (state.status === 'loading') {
    return (
      <section className="e-panel e-prem" id="premium" aria-busy="true">
        <h2>{P.title}</h2>
        <p className="e-prem-intro" role="status">{P.loading}</p>
      </section>
    );
  }
  if (state.status === 'error') {
    return (
      <section className="e-panel e-prem" id="premium">
        <h2>{P.title}</h2>
        <p className="inline-error" role="alert">{P.error}</p>
        <button className="e-btn e-btn-ghost e-btn-sm" type="button" onClick={() => setAttempt(attempt + 1)}>
          {P.retry}
        </button>
      </section>
    );
  }

  const { report } = state;
  return (
    <>
      {devOpen && <p className="e-prem-dev">{P.devBadge}</p>}
      {premiumPanels(
        applyTimelineSwaps(governmentSwaps ? applyGovernmentSwaps(report, governmentSwaps, governmentPicks) : report, profileSwaps ?? {}),
        axes,
        results,
        shareButton,
        onGovernmentSwap && governmentSwaps ? { swaps: governmentSwaps, onSwap: onGovernmentSwap } : undefined,
        onProfileSwap && profileSwaps ? { original: report.timeline, swaps: profileSwaps, onSwap: onProfileSwap } : undefined
      ).map(({ id, node }) => (
        <Fragment key={id}>{node}</Fragment>
      ))}
      {/* Só na página: o PDF usa premiumPanels sem esta seção. Sem token (modo de desenvolvimento) não há o que guardar. */}
      {token && <SaveAccessLink token={token} />}
    </>
  );
}
