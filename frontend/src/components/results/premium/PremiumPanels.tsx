import type { ReactNode } from 'react';
import type { Axis, AxisResult, PersonalityMatch, PremiumReport } from '../../../types/quiz';
import { AxisAnalysisPanel } from './AxisAnalysisPanel';
import { CountriesByAreaPanel } from './CountriesByAreaPanel';
import { DisagreementPanel } from './DisagreementPanel';
import { GovernmentPanel, type SeatKey } from './GovernmentPanel';
import { TimelinePanel, type TimelineSwap } from './TimelinePanel';
import { PARTIES_ENABLED } from '../../../utils/partyLogos';
import { TopCountriesPanel, TopPartiesPanel } from './TopListsPanel';

/**
 * As seções do Relatório completo, na ordem da página. A página e o PDF usam as MESMAS seções (o PDF as imprime com o
 * layout da tela), por isso a lista fica aqui e os dois a consomem.
 */
export function premiumPanels(
  report: PremiumReport,
  axes: Axis[],
  results: Map<string, AxisResult>,
  /** O botão de compartilhar o cartão de cada seção que tem um (só na página; o PDF não passa nada). */
  shareButton?: (kind: 'government' | 'areas' | 'timeline' | 'living') => ReactNode,
  /** Troca de quem ocupa cada cargo do governo ideal (só na página; o PDF não passa nada). */
  government?: { swaps: Record<string, string>; onSwap: (seatKey: SeatKey, personalityId: string | null, found?: PersonalityMatch, others?: Record<string, string>) => void },
  /** Troca dos destaques da linha do tempo (só na página). */
  timelineSwap?: TimelineSwap
): { id: string; node: ReactNode }[] {
  return [
    {
      id: 'eixos',
      node: (
        <AxisAnalysisPanel
          analysis={report.axisAnalysis}
          axes={axes}
          results={results}
          disagreements={report.disagreements}
          countries={report.topCountries}
          personalities={report.personalitiesByArea}
        />
      )
    },
    {
      id: 'discorda',
      node: (
        <DisagreementPanel
          axes={axes}
          disagreements={report.disagreements}
          results={results}
          countries={report.topCountries}
          personalities={report.personalitiesByArea}
        />
      )
    },
    {
      id: 'governo',
      node: (
        <GovernmentPanel
          seats={report.idealGovernment}
          category={report.disagreements.find((item) => item.kind === 'ideology')?.ideologyCategory ?? ''}
          footer={shareButton?.('government')}
          swaps={government?.swaps}
          onSwap={government?.onSwap}
        />
      )
    },
    { id: 'areas-paises', node: <CountriesByAreaPanel areas={report.countriesByArea ?? []} footer={shareButton?.('areas')} /> },
    { id: 'tempo', node: <TimelinePanel timeline={report.timeline} axes={axes} results={results} footer={shareButton?.('timeline')} swap={timelineSwap} /> },
    { id: 'paises', node: <TopCountriesPanel countries={report.topCountries} axes={axes} results={results} footer={shareButton?.('living')} /> },
    ...(PARTIES_ENABLED && report.topParties?.length ? [{ id: 'partidos', node: <TopPartiesPanel parties={report.topParties} /> }] : [])
  ];
}
