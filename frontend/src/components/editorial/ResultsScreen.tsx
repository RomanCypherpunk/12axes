import { applyDimensionSwaps, applyTimelineSwaps, loadProfileSwaps, saveProfileSwaps, type ProfileSwaps } from '../../utils/profileSwaps';
import { dimensionSheet, type DimensionTarget } from '../results/dimensionSheet';
import { ProfileSwapSheet } from '../results/ProfileSwapSheet';
import { P } from '../results/premium/premiumText';
import type { ProfileDimension } from '../../types/quiz';
import { lazy, Suspense, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { LANG, t } from '../../i18n';
import type { Axis, AxisResult, PersonalityMatch, PremiumReport, QuizPayload, QuizResult } from '../../types/quiz';
import { catStyle } from '../../utils/ideologyColors';
import { PdfReport } from '../report/PdfReport';
import { ContinueQuiz, type ContinueQuizProps } from '../results/ContinueQuiz';
import '../../styles/report.css';
import { BooksSection } from '../results/BooksSection';
import { AreasSection } from '../results/AreasSection';
import { AxesSection } from '../results/AxesSection';
import { CompareSection } from '../results/CompareSection';
import { ComparePersonSection } from '../results/ComparePersonSection';
import { CountriesSection } from '../results/CountriesSection';
import { CountryMapSection } from '../results/CountryMapSection';
import { resolveIdeologyColor } from '../../utils/ideologyColors';
import { loadAllRegions, type MapRegion, type MapRegionData } from '../../utils/countryMapData';
import { fetchCountriesMap, fetchSpectra, type SpectrumScore, type CountryScore } from '../../services/quizApi';
import { ElectionPicker, ElectionsSection } from '../results/ElectionsSection';
import { IdeologiesSection } from '../results/IdeologiesSection';
import { PartiesSection } from '../results/PartiesSection';
import { PersonalitiesSection } from '../results/PersonalitiesSection';
import { PoliticalCompassSection } from '../results/PoliticalCompassSection';
import { ResultsNav } from '../results/ResultsNav';
import { applyGovernmentSwaps, loadGovernmentPicks, loadGovernmentSwaps, saveGovernmentPicks, saveGovernmentSwaps, type GovernmentPicks, type GovernmentSwaps } from '../../utils/governmentSwaps';
import { ConflictsSection } from '../results/ConflictsSection';
import { FullSharePreviewSection } from '../results/FullSharePreviewSection';
import { SharePreviewSection } from '../results/SharePreviewSection';
import { SignatureSection } from '../results/SignatureSection';
import { ArchetypeSection } from '../results/ArchetypeSection';
import { PoliticalValuesSection } from '../results/PoliticalValuesSection';
import { ResultsHero } from '../results/ResultsHero';
import { findArchetypes } from '../../utils/archetype';
import { findIdealCountry } from '../../utils/idealCountry';
import { IdealCountrySection } from '../results/IdealCountrySection';
import { SpectraSection } from '../results/SpectraSection';
import { computeCompass } from '../../utils/politicalCompass';
import { PARTIES_ENABLED } from '../../utils/partyLogos';
import type { SavedAnswers } from '../../utils/quizProgress';
import type { Religion } from '../../utils/religion';
import { MatchInsightProvider } from '../results/MatchInsight';
import { PaywallModal, type PaywallSource } from '../results/PaywallModal';
import { UnlockCelebration } from '../results/UnlockCelebration';
import { PaywallSection } from '../results/PaywallSection';
import { PreviewSwitch } from '../results/PreviewSwitch';
import { usePremiumAccess } from '../results/usePremiumAccess';
import { LockIcon } from '../results/LockIcon';
import { SectionShareButton, type ShareKind } from '../results/SectionShareButton';
import { CsvIcon, DownloadIcon, ShareImageIcon } from './primitives';
import { downloadRankingXlsx } from '../../utils/rankingXlsx';
import { track } from '../../utils/analytics';
import { pdfButtonAction } from '../../utils/pdfAccess';
import { paywallEnabled, paywallMode, salesOpen } from '../../utils/paywallFlag';

// Modo de desenvolvimento local do Relatório Completo: abre sem pagamento (o backend também precisa de PREMIUM_DEV_OPEN).
// Fica fora do build de produção porque a variável só existe em frontend/.env.local.
const PREMIUM_DEV_OPEN = import.meta.env.VITE_PREMIUM_DEV_OPEN === 'true';
// Compra do Relatório completo (Mercado Pago): VITE_PAYWALL_ENABLED = true (todos), preview (só navegadores marcados com ?paywall=1),
// paused (vendas pausadas: só quem já pagou vê o relatório) ou
// desligada (padrão). Ver utils/paywallFlag.
// Dois interruptores: VITE_PAYWALL_ENABLED (português, reais) e VITE_PAYWALL_EN_ENABLED (qualquer outro idioma, dólar, pela Paddle).
const PAYWALL_MODE = paywallMode(LANG === 'pt' ? import.meta.env.VITE_PAYWALL_ENABLED : import.meta.env.VITE_PAYWALL_EN_ENABLED);
const PremiumReportSection = lazy(() => import('../results/premium/PremiumReportSection'));

interface ResultsScreenProps {
  result: QuizResult;
  quiz: QuizPayload | null;
  axes: Axis[];
  axisResults: Map<string, AxisResult>;
  isSharing: boolean;
  error: string | null;
  onShare: () => void;
  religion?: Religion | null;
  /** Abre a edição das respostas; só vem quando este navegador guardou as respostas deste resultado. */
  onEditAnswers?: () => void;
  /** Simulação livre dos eixos: carrega os resultados da combinação escolhida. */
  onSimulate?: (leftPercents: Record<string, number>) => void | Promise<void>;
  /** Só existe enquanto o resultado na tela é uma simulação dos eixos. */
  onRevertSimulation?: () => void;
  /** Respostas deste resultado, quando este navegador as tem: o relatório pago usa para mostrar o que mais pesou em cada eixo. */
  premiumAnswers?: SavedAnswers | null;
  /** Só no resultado da própria pessoa em versão menor que a de 240: continuar o quiz de onde ele está. */
  continueQuiz?: ContinueQuizProps | null;
}

// Um evento do GA4 por botão de compartilhar (nomes definidos para os relatórios).
const SHARE_EVENTS: Record<ShareKind, string> = {
  compass: 'button_click_share_compass',
  archetype: 'button_click_share_archetype',
  idealCountry: 'button_click_share_idealCountry',
  personalities: 'button_click_share_personalities',
  countries: 'button_click_share_countries',
  map: 'button_click_share_map',
  parties: 'button_click_share_parties',
  elections: 'button_click_share_elections',
  spectra: 'button_click_share_espectrum',
  government: 'button_click_share_government',
  timeline: 'button_click_share_timeline',
  living: 'button_click_share_countriesToLive',
  areas: 'button_click_share_areas',
  full: 'button_click_share_full',
  conflicts: 'button_click_share_conflicts'
};

export function ResultsScreen({ result, quiz, axes, axisResults, isSharing, error, onShare, religion, onEditAnswers, onSimulate, onRevertSimulation, premiumAnswers, continueQuiz }: ResultsScreenProps) {
  const top = result.topMatch;
  const PAYWALL_ENABLED = useMemo(
    () =>
      paywallEnabled({
        mode: PAYWALL_MODE,
        search: window.location.search,
        storage: (() => {
          try {
            return window.localStorage;
          } catch {
            return null;
          }
        })()
      }),
    []
  );
  // Com as vendas pausadas o relatório segue aberto a quem pagou (PAYWALL_ENABLED), mas ninguém vê a compra (SALES_OPEN).
  const SALES_OPEN = useMemo(
    () =>
      salesOpen({
        mode: PAYWALL_MODE,
        enabled: PAYWALL_ENABLED,
        search: window.location.search,
        storage: (() => {
          try {
            return window.localStorage;
          } catch {
            return null;
          }
        })()
      }),
    [PAYWALL_ENABLED]
  );
  const showParties = PARTIES_ENABLED && (result.topPartyMatches?.length ?? 0) > 0;
  const compass = computeCompass(axisResults);
  const politicalValues = result.politicalValues ?? [];
  const archetypes = findArchetypes(axisResults);
  // Só em português por enquanto: os textos dos países ideais ainda não foram traduzidos.
  const idealCountry = findIdealCountry(axisResults);
  const [printingPdf, setPrintingPdf] = useState(false);
  // Eleição mostrada na seção "Eleições" (o seletor de país ao lado do compartilhar escolhe qual).
  const [electionIndex, setElectionIndex] = useState(0);
  const elections = result.elections ?? [];
  const shownElection = elections[electionIndex % Math.max(elections.length, 1)];
  // Cartão de compartilhamento de uma seção (países, personalidades, partidos ou arquétipo). O módulo do cartão (e o
  // html-to-image) só carrega no clique.
  const [sharingKind, setSharingKind] = useState<ShareKind | null>(null);
  // Região aberta no mapa: é a que o cartão do mapa mostra.
  const mapRegion = useRef<MapRegion>('world');
  // Posições simuladas na seção de conflitos: o cartão sai como a tela está.
  const simulatedConflicts = useRef<Record<string, number>>({});
  const [shareError, setShareError] = useState<{ kind: ShareKind; message: string } | null>(null);
  const shareSection = async (kind: ShareKind) => {
    if (sharingKind) return;
    setSharingKind(kind);
    setShareError(null);
    track('share_section', { section: kind });
    track(SHARE_EVENTS[kind]);
    try {
      const sharedReligion = religion ?? null;
      if (kind === 'countries') await (await import('../../utils/countriesShareCard')).exportCountriesShare(swappedResult, sharedReligion);
      else if (kind === 'personalities') await (await import('../../utils/personalitiesShareCard')).exportPersonalitiesShare(swappedResult, sharedReligion);
      else if (kind === 'parties') await (await import('../../utils/partiesShareCard')).exportPartiesShare(swappedResult, sharedReligion);
      else if (kind === 'elections') await (await import('../../utils/electionsShareCard')).exportElectionsShare(swappedResult, shownElection, sharedReligion);
      else if (kind === 'compass') await (await import('../../utils/compassShareCard')).exportCompassShare(swappedResult, axes, sharedReligion);
      else if (kind === 'archetype') await (await import('../../utils/archetypeShareCard')).exportArchetypeShare(swappedResult, quiz, axes, quiz?.variant ?? 'short', sharedReligion);
      else if (kind === 'full') await (await import('../../utils/fullShareCard')).exportFullShare(swappedResult, quiz, axes, quiz?.variant ?? 'short', sharedReligion);
      else if (kind === 'conflicts') await (await import('../../utils/conflictsShareCard')).exportConflictsShare(swappedResult, sharedReligion, simulatedConflicts.current);
      else if (kind === 'idealCountry') await (await import('../../utils/idealCountryShareCard')).exportIdealCountryShare(swappedResult, sharedReligion);
      else if (kind === 'spectra') await (await import('../../utils/spectraShareCard')).exportSpectraShare(swappedResult, sharedReligion);
      else if (kind === 'map') await (await import('../../utils/mapShareCard')).exportMapShare(swappedResult, mapRegion.current, sharedReligion);
      else if (shownReport) {
        // As seções do relatório pago usam o relatório que já está carregado na página, com as trocas do governo ideal que o usuário fez.
        if (kind === 'government') await (await import('../../utils/governmentShareCard')).exportGovernmentShare(swappedResult, shownReport, sharedReligion);
        else if (kind === 'areas') await (await import('../../utils/areasShareCard')).exportAreasShare(swappedResult, shownReport, sharedReligion);
        else if (kind === 'timeline') await (await import('../../utils/timelineShareCard')).exportTimelineShare(swappedResult, shownReport, sharedReligion);
        else await (await import('../../utils/livingShareCard')).exportLivingShare(swappedResult, shownReport, sharedReligion);
      }
    } catch {
      setShareError({ kind, message: t.errImage });
    } finally {
      setSharingKind(null);
    }
  };
  const shareButton = (kind: ShareKind, extra?: ReactNode) => (
    <SectionShareButton
      kind={kind}
      sharing={sharingKind === kind}
      error={shareError?.kind === kind ? shareError.message : null}
      onShare={() => void shareSection(kind)}
      extra={extra}
    />
  );
  // Identidade do resultado para o relatório pago: os 12 valores, na ordem dos eixos.
  const premiumVector = useMemo(() => result.axes.map((axis) => axis.leftPercent), [result]);
  // Resultado visto: uma vez por resultado (quem fez o teste agora ou abriu um link). Junto com quiz_start e quiz_complete mostra
  // onde o funil perde gente antes do convite.
  const vectorKey = premiumVector.join(',');
  useEffect(() => {
    track('result_view', { entry: quiz ? 'quiz' : 'link', category: top.category });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vectorKey]);
  // Trocas "por dimensão" e da linha do tempo, guardadas por resultado como as do governo.
  const [profileSwaps, setProfileSwaps] = useState<ProfileSwaps>(() => loadProfileSwaps(vectorKey));
  useEffect(() => setProfileSwaps(loadProfileSwaps(vectorKey)), [vectorKey]);
  const swapProfile = useCallback(
    (key: string, id: string | null) => {
      setProfileSwaps((current) => {
        const next = { ...current };
        if (id) next[key] = id;
        else delete next[key];
        saveProfileSwaps(vectorKey, next);
        return next;
      });
      track(id ? 'profile_swap' : 'profile_swap_reset', { slot: key });
    },
    [vectorKey]
  );
  // O relatório pago, quando carregado: de lá vêm a aba "Área de atuação" e o ranking da planilha.
  const [premiumReport, setPremiumReport] = useState<PremiumReport | null>(null);
  // Quem o usuário pôs no lugar da sugestão em cada cargo do governo ideal: vale para a página, o PDF e o cartão, e fica guardado.
  const [governmentSwaps, setGovernmentSwaps] = useState<GovernmentSwaps>(() => loadGovernmentSwaps(vectorKey));
  const [governmentPicks, setGovernmentPicks] = useState<GovernmentPicks>(() => loadGovernmentPicks(vectorKey));
  useEffect(() => {
    setGovernmentSwaps(loadGovernmentSwaps(vectorKey));
    setGovernmentPicks(loadGovernmentPicks(vectorKey));
  }, [vectorKey]);
  const swapGovernmentSeat = useCallback(
    (seatKey: string, personalityId: string | null, found?: PersonalityMatch, others?: GovernmentSwaps) => {
      if (personalityId && found) {
        setGovernmentPicks((current) => {
          const next = { ...current, [personalityId]: found };
          saveGovernmentPicks(vectorKey, next);
          return next;
        });
      }
      setGovernmentSwaps((current) => {
        const next = { ...current, ...others };
        if (personalityId) next[seatKey] = personalityId;
        else delete next[seatKey];
        saveGovernmentSwaps(vectorKey, next);
        return next;
      });
      track(personalityId ? 'government_swap' : 'government_swap_reset', { seat: seatKey });
    },
    [vectorKey]
  );
  // Só em desenvolvimento (PREMIUM_DEV_OPEN): alterna entre a página paga e a grátis (com o convite), para ajustar o layout
  // dos dois lados sem pagar. Também aceita ?preview=free no endereço.
  const [preview, setPreview] = useState<'paid' | 'free'>(() =>
    new URLSearchParams(window.location.search).get('preview') === 'free' ? 'free' : 'paid'
  );
  const previewAsFree = PREMIUM_DEV_OPEN && preview === 'free';
  const realAccess = usePremiumAccess(premiumVector, PAYWALL_ENABLED && (!PREMIUM_DEV_OPEN || previewAsFree));
  // Na pré-visualização grátis o acesso é sempre "sem acesso", mesmo que haja um token guardado.
  // Mas o estado de "sem acesso" real (compra em andamento, erro do pagamento) continua valendo, para o convite mostrar o que aconteceu.
  const access = previewAsFree
    ? { ...realAccess, state: realAccess.state.status === 'locked' ? realAccess.state : { status: 'locked' as const, problem: null, busy: false } }
    : realAccess;
  const [paywallOpen, setPaywallOpen] = useState(false);
  // De onde veio a abertura do modal e quando, para o modal_close dizer a origem e quanto tempo a pessoa ficou.
  const paywallOpened = useRef<{ source: PaywallSource; at: number }>({ source: 'section_final', at: 0 });
  // Comemoração na volta do pagamento. Para ver sem pagar: em desenvolvimento (npm run dev, ou o backend com PREMIUM_DEV_OPEN), abrir o resultado com ?celebrate=1.
  const [celebrationClosed, setCelebrationClosed] = useState(false);
  const devCelebrate = (import.meta.env.DEV || PREMIUM_DEV_OPEN) && new URLSearchParams(window.location.search).get('celebrate') === '1';
  const celebrating = (access.justPaid || devCelebrate) && !celebrationClosed;
  const openPaywall = (source: PaywallSource) => {
    track('paywall_view', { source });
    paywallOpened.current = { source, at: Date.now() };
    setPaywallOpen(true);
  };
  const closePaywall = () => {
    const { source, at } = paywallOpened.current;
    track('modal_close', { source, seconds_open: Math.round((Date.now() - at) / 1000) });
    setPaywallOpen(false);
  };
  const premiumToken = access.state.status === 'unlocked' ? access.state.token : null;
  const hasPremium = (PREMIUM_DEV_OPEN && !previewAsFree) || premiumToken !== null;
  const shownReport = useMemo(
    () => (hasPremium && premiumReport ? applyTimelineSwaps(applyGovernmentSwaps(premiumReport, governmentSwaps, governmentPicks), profileSwaps) : null),
    [hasPremium, premiumReport, governmentSwaps, governmentPicks, profileSwaps]
  );
  // O resultado com as trocas "por dimensão" de quem tem o relatório (página, PDF e cartões).
  const options = hasPremium ? premiumReport?.options : undefined;
  const swappedResult = useMemo(() => (options ? applyDimensionSwaps(result, options, profileSwaps) : result), [result, options, profileSwaps]);
  const [swapping, setSwapping] = useState<DimensionTarget | null>(null);
  const dimensionSwap = (kind: DimensionTarget['kind'], group = 'current') =>
    options &&
    ((dimension: ProfileDimension) => {
      const target: DimensionTarget = { kind, group, dimension };
      const shown = dimensionSheet(target, swappedResult, result, options);
      return shown ? {
        label: P.profileSwap.aria(shown.current.name),
        swapped: Boolean(profileSwaps[shown.key]),
        onOpen: () => setSwapping(target)
      } : undefined;
    });
  const sheet = swapping && options ? dimensionSheet(swapping, swappedResult, result, options) : null;

  // O PDF é do Relatório completo: sem acesso (e com a compra ligada), o botão abre o modal de compra em vez de imprimir.
  // Botão "Baixar em PDF" do e-mail (?pdf=1): com o relatório liberado e carregado, abre a impressão uma vez.
  const pdfRequested = useRef(new URLSearchParams(window.location.search).get('pdf') === '1');
  useEffect(() => {
    if (!pdfRequested.current || !shownReport) return;
    pdfRequested.current = false;
    setPrintingPdf(true);
  }, [shownReport]);

  const handlePdf = () => {
    const action = pdfButtonAction(SALES_OPEN, hasPremium);
    track('pdf_export_click', { locked: action === 'openModal' });
    if (action === 'openModal') openPaywall('pdf');
    else setPrintingPdf(true);
  };

  // O mapa do PDF vem de fora (notas dos países e contornos): o relatório só é montado depois que ele chega. `null` = não
  // deu para carregar, e o PDF sai sem a seção.
  const [pdfMap, setPdfMap] = useState<MapRegionData<CountryScore>[] | null | undefined>(undefined);
  const [pdfSpectra, setPdfSpectra] = useState<SpectrumScore[] | null>(null);
  useEffect(() => {
    if (!printingPdf) {
      return;
    }
    let cancelled = false;
    // Os espectros vêm antes do mapa, que é o que libera a montagem do relatório.
    const spectra = fetchSpectra(result.axes.map((axis) => axis.leftPercent), religion ?? null)
      .then((data) => !cancelled && setPdfSpectra(data))
      .catch(() => !cancelled && setPdfSpectra(null));
    fetchCountriesMap(result.axes.map((axis) => axis.leftPercent), religion ?? null)
      .then((list) => loadAllRegions(list))
      .then((regions) => spectra.then(() => !cancelled && setPdfMap(regions)))
      .catch(() => spectra.then(() => !cancelled && setPdfMap(null)));
    return () => {
      cancelled = true;
      setPdfMap(undefined);
    };
  }, [printingPdf, result, religion]);

  // O relatório é montado fora da tela; quando imagens e fontes carregam, o diálogo de
  // impressão do navegador gera o PDF. O título da aba vira o nome sugerido do arquivo.
  useEffect(() => {
    if (!printingPdf || pdfMap === undefined) {
      return;
    }
    let cancelled = false;
    const previousTitle = document.title;
    const finish = () => {
      document.title = previousTitle;
      setPrintingPdf(false);
    };
    (async () => {
      const images = Array.from(document.querySelectorAll<HTMLImageElement>('.rp-root img'));
      // O relatório fica fora da tela, e imagens "lazy" fora da tela nunca carregam: sem isto a espera abaixo não termina.
      images.forEach((img) => {
        img.loading = 'eager';
      });
      // Teto de 12 s: uma imagem que não chega não pode travar a geração do PDF.
      await Promise.race([
        Promise.allSettled(images.map((img) => (img.complete ? Promise.resolve() : img.decode()))),
        new Promise((resolve) => setTimeout(resolve, 12000))
      ]);
      await document.fonts?.ready;
      if (cancelled) {
        return;
      }
      document.title = `${t.report.fileName}-${new Date().toISOString().slice(0, 10)}`;
      window.addEventListener('afterprint', finish, { once: true });
      window.print();
    })();
    return () => {
      cancelled = true;
      window.removeEventListener('afterprint', finish);
    };
  }, [printingPdf, pdfMap]);

  // Compartilhar e baixar o PDF ficam logo depois do cartão do resultado; com acesso, o PDF e a planilha voltam no fim do relatório.
  const pdfButton = (
    <button className="e-btn e-btn-ghost e-btn-wrap" type="button" onClick={handlePdf} disabled={printingPdf || (hasPremium && !shownReport)}>
      {printingPdf ? t.generatingPdf : SALES_OPEN || hasPremium ? t.downloadPdfFull : t.downloadPdf}{' '}
      {SALES_OPEN && !hasPremium ? <LockIcon className="e-btn-lock" /> : <DownloadIcon />}
    </button>
  );
  // O cartão do resultado: o botão e a prévia do celular chamam o mesmo compartilhamento.
  const shareResult = () => {
    track('button_click_share_result');
    onShare();
  };
  const actions = (
    <div className="e-actions">
      <button className="e-btn e-btn-share" type="button" onClick={shareResult} disabled={isSharing}>
        {isSharing ? t.generatingPng : t.saveOrShare} <ShareImageIcon />
      </button>
      {pdfButton}
    </div>
  );

  const screen = (
    <main className="ed e-res has-hero" id="resultados" style={catStyle(top.category, top.ideologyId) as CSSProperties}>
      <ResultsHero result={result} extra={continueQuiz && <ContinueQuiz {...continueQuiz} />} />
      <div className="e-wrap e-res-grid">
        <div className="e-res-main">
          {/* Cartão do resultado e as ações (compartilhar e PDF completo): logo depois da ideologia. */}
          <SharePreviewSection result={result} quiz={quiz} axes={axes} religion={religion} isSharing={isSharing} onShare={shareResult} />

          {actions}
          {error && <p className="inline-error" role="alert">{error}</p>}

          <AxesSection axes={axes} results={axisResults} religion={religion} onEditAnswers={onEditAnswers} onSimulate={onSimulate} onRevert={onRevertSimulation} />

          <SignatureSection unusual={result.mostUnusualAxis} common={result.mostCommonAxis} tension={result.axisTension} axes={axes} results={axisResults} expandableTension />

          {compass && (
            <PoliticalCompassSection
              position={compass}
              category={top.category}
              ideologyId={top.ideologyId}
              moralAxis={axes.find((axis) => axis.id === 'moral')}
            />
          )}

          <PoliticalValuesSection values={politicalValues} category={top.category} ideologyId={top.ideologyId} religion={religion} footer={shareButton('compass')} />

          {archetypes && <ArchetypeSection primary={archetypes[0]} secondary={archetypes[1]} footer={shareButton('archetype')} />}

          <PersonalitiesSection
            footer={shareButton('personalities')}
            top={result.topPersonalityMatch}
            contrast={result.contrastPersonalityMatch}
            dimensions={swappedResult.dimensionMatches}
            dimensionSwap={dimensionSwap('personality')}
            distant={result.bottomPersonalityMatches}
            axes={axes}
            results={axisResults}
          />

          <AreasSection
            generalMatches={result.personalityMatches}
            areaMatches={shownReport?.personalitiesByArea ?? []}
            axes={axes}
            results={axisResults}
            areaLocked={!hasPremium}
            onUnlock={SALES_OPEN ? () => openPaywall('areas') : undefined}
          />

          <CountriesSection
            current={result.topCountryMatch}
            historical={result.topHistoricalCountryMatch}
            dimensions={swappedResult.countryDimensionMatches}
            groups={swappedResult.countryGroups}
            dimensionSwap={options && ((group) => dimensionSwap('country', group)!)}
            distant={result.bottomCountryMatches}
            axes={axes}
            results={axisResults}
            footer={shareButton('countries')}
          />

          <ConflictsSection conflicts={result.conflicts ?? []} footer={shareButton('conflicts')} onPositions={(positions) => { simulatedConflicts.current = positions; }} />

          <CountryMapSection
            results={result.axes}
            color={resolveIdeologyColor(top.category, top.ideologyId)}
            religion={religion}
            onRegionChange={(region) => (mapRegion.current = region)}
            footer={shareButton('map')}
          />

          {idealCountry && <IdealCountrySection country={idealCountry} footer={shareButton('idealCountry')} tint={resolveIdeologyColor(top.category, top.ideologyId).base} />}

          <BooksSection books={result.bookRecommendations} />

          {showParties && (
            <PartiesSection
              footer={shareButton('parties')}
              current={result.topPartyMatch}
              historical={result.topHistoricalPartyMatch}
              top={result.topPartyMatches ?? []}
              dimensions={swappedResult.partyDimensionMatches ?? []}
              dimensionSwap={dimensionSwap('party')}
              distant={result.bottomPartyMatches ?? []}
              axes={axes}
              results={axisResults}
            />
          )}

          {shownElection && (
            <ElectionsSection
              election={shownElection}
              footer={shareButton(
                'elections',
                elections.length > 1 && (
                  <ElectionPicker elections={elections} index={electionIndex % elections.length} onSelect={setElectionIndex} />
                )
              )}
            />
          )}


          <SpectraSection vector={premiumVector} religion={religion ?? null} footer={shareButton('spectra')} />

          <IdeologiesSection others={result.matches.slice(1, 4)} distant={result.bottomIdeologyMatch} />

          <FullSharePreviewSection result={result} quiz={quiz} axes={axes} religion={religion} isSharing={sharingKind === 'full'} onShare={() => void shareSection('full')} footer={shareButton('full')} />

          {hasPremium ? (
            <Suspense fallback={null}>
              <PremiumReportSection
                vector={premiumVector}
                answers={premiumAnswers ?? null}
                token={premiumToken}
                religion={religion ?? null}
                axes={axes}
                results={axisResults}
                devOpen={PREMIUM_DEV_OPEN && !previewAsFree}
                onReport={(report) => {
                  setPremiumReport(report);
                  if (report) track('premium_report_view');
                }}
                onDenied={access.revoke}
                shareButton={shareButton}
                governmentSwaps={governmentSwaps}
                governmentPicks={governmentPicks}
                onGovernmentSwap={swapGovernmentSeat}
                profileSwaps={profileSwaps}
                onProfileSwap={swapProfile}
              />
            </Suspense>
          ) : (
            SALES_OPEN && <PaywallSection access={access} onOpen={openPaywall} result={result} axes={axes} results={axisResults} religion={religion ?? null} />
          )}

          {/* Fim do relatório (depois de "Guarde o seu acesso"): o PDF de novo e a planilha do ranking completo. */}
          {hasPremium && shownReport && (
            <div className="e-actions">
              {pdfButton}
              <button className="e-btn e-btn-ghost e-btn-wrap" type="button" onClick={() => void downloadRankingXlsx(shownReport.ranking, LANG, top.category)}>
                {t.exportCsv} <CsvIcon />
              </button>
            </div>
          )}


          {sheet && (
            <ProfileSwapSheet
              label={sheet.label}
              current={sheet.current}
              options={sheet.options}
              swapped={Boolean(profileSwaps[sheet.key])}
              originalId={sheet.originalId}
              onPick={(id) => {
                swapProfile(sheet.key, id === sheet.originalId ? null : id);
                setSwapping(null);
              }}
              onClose={() => setSwapping(null)}
            />
          )}

          {celebrating && <UnlockCelebration name={top.name} category={top.category} token={premiumToken ?? (devCelebrate ? 'token-de-teste' : null)} onClose={() => setCelebrationClosed(true)} />}

          {paywallOpen && !hasPremium && SALES_OPEN && (
            <PaywallModal
              access={access}
              category={top.category}
              source={paywallOpened.current.source}
              onClose={closePaywall}
            />
          )}

          {PREMIUM_DEV_OPEN && <PreviewSwitch value={preview} onChange={setPreview} />}

          <ComparePersonSection axes={axes} results={axisResults} religion={religion} />

          <CompareSection
            axes={axes}
            results={axisResults}
            religion={religion}
            userCategory={top.category}
            closest={result.topPersonalityMatch}
            farthest={result.bottomPersonalityMatches?.[0] ?? null}
          />
        </div>

        <aside className="e-side" aria-label={t.resultsSummaryAria}>
          <ResultsNav hasElections={(result.elections?.length ?? 0) > 0} premium={hasPremium} premiumTarget={SALES_OPEN ? 'relatorio-completo' : null} hasBooks={(result.bookRecommendations?.length ?? 0) > 0} hasCompass={compass !== null} hasParties={showParties} hasValues={politicalValues.length > 0} hasArchetype={archetypes !== null} hasIdealCountry={idealCountry !== null} hasConflicts={(result.conflicts?.length ?? 0) > 0} />
        </aside>
      </div>
      {printingPdf && pdfMap !== undefined && pdfButtonAction(SALES_OPEN, hasPremium) === 'print' &&
        createPortal(
          <div className="rp-root" aria-hidden="true">
            <PdfReport
              result={swappedResult}
              axes={axes}
              axisResults={axisResults}
              answeredCount={quiz ? quiz.questions.length : null}
              religion={religion}
              values={politicalValues}
              idealCountry={idealCountry}
              premium={hasPremium ? shownReport : null}
              mapRegions={pdfMap}
              spectra={pdfSpectra}
            />
          </div>,
          document.body
        )}
    </main>
  );

  // No relatório pago, as fichas de personalidades, países e partidos mostram o que aproxima e afasta o usuário de cada um.
  return hasPremium ? (
    <MatchInsightProvider axes={axes} results={axisResults}>
      {screen}
    </MatchInsightProvider>
  ) : (
    screen
  );
}
