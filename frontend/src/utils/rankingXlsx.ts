import type { PremiumRanking, RankingRow } from '../types/quiz';
import { resolveIdeologyColor } from './ideologyColors';

type Lang = 'pt' | 'en' | 'es' | 'de' | 'it' | 'ru' | 'fr' | 'zh' | 'hi' | 'ja';
type Kind = keyof PremiumRanking;

interface SheetText {
  name: string;
  /** Rótulo da coluna do nome: "Partido", "País"... */
  subject: string;
  /** Países e partidos têm perfis históricos; ideologias e personalidades, não. */
  hasHistorical: boolean;
}

const KINDS: Kind[] = ['ideologies', 'personalities', 'countries', 'parties'];

const TEXT: Record<Lang, Record<Kind, SheetText>> = {
  pt: {
    ideologies: { name: 'Ideologias', subject: 'Ideologia', hasHistorical: false },
    personalities: { name: 'Personalidades', subject: 'Personalidade', hasHistorical: false },
    countries: { name: 'Países', subject: 'País', hasHistorical: true },
    parties: { name: 'Partidos', subject: 'Partido', hasHistorical: true }
  },
  en: {
    ideologies: { name: 'Ideologies', subject: 'Ideology', hasHistorical: false },
    personalities: { name: 'Figures', subject: 'Figure', hasHistorical: false },
    countries: { name: 'Countries', subject: 'Country', hasHistorical: true },
    parties: { name: 'Parties', subject: 'Party', hasHistorical: true }
  },
  es: {
    ideologies: { name: 'Ideologías', subject: 'Ideología', hasHistorical: false },
    personalities: { name: 'Personalidades', subject: 'Personalidad', hasHistorical: false },
    countries: { name: 'Países', subject: 'País', hasHistorical: true },
    parties: { name: 'Partidos', subject: 'Partido', hasHistorical: true }
  },
  de: {
    ideologies: { name: 'Ideologien', subject: 'Ideologie', hasHistorical: false },
    personalities: { name: 'Persönlichkeiten', subject: 'Persönlichkeit', hasHistorical: false },
    countries: { name: 'Länder', subject: 'Land', hasHistorical: true },
    parties: { name: 'Parteien', subject: 'Partei', hasHistorical: true }
  },
  it: {
    ideologies: { name: 'Ideologie', subject: 'Ideologia', hasHistorical: false },
    personalities: { name: 'Personalità', subject: 'Personalità', hasHistorical: false },
    countries: { name: 'Paesi', subject: 'Paese', hasHistorical: true },
    parties: { name: 'Partiti', subject: 'Partito', hasHistorical: true }
  },
  ru: {
    ideologies: { name: 'Идеологии', subject: 'Идеология', hasHistorical: false },
    personalities: { name: 'Личности', subject: 'Личность', hasHistorical: false },
    countries: { name: 'Страны', subject: 'Страна', hasHistorical: true },
    parties: { name: 'Партии', subject: 'Партия', hasHistorical: true }
  },
  fr: {
    ideologies: { name: 'Idéologies', subject: 'Idéologie', hasHistorical: false },
    personalities: { name: 'Personnalités', subject: 'Personnalité', hasHistorical: false },
    countries: { name: 'Pays', subject: 'Pays', hasHistorical: true },
    parties: { name: 'Partis', subject: 'Parti', hasHistorical: true }
  },
  zh: {
    ideologies: { name: '意识形态', subject: '意识形态', hasHistorical: false },
    personalities: { name: '人物', subject: '人物', hasHistorical: false },
    countries: { name: '国家', subject: '国家', hasHistorical: true },
    parties: { name: '政党', subject: '政党', hasHistorical: true }
  },
  hi: {
    ideologies: { name: 'विचारधाराएँ', subject: 'विचारधारा', hasHistorical: false },
    personalities: { name: 'व्यक्तित्व', subject: 'व्यक्तित्व', hasHistorical: false },
    countries: { name: 'देश', subject: 'देश', hasHistorical: true },
    parties: { name: 'दल', subject: 'दल', hasHistorical: true }
  },
  ja: {
    ideologies: { name: 'イデオロギー', subject: 'イデオロギー', hasHistorical: false },
    personalities: { name: '人物', subject: '人物', hasHistorical: false },
    countries: { name: '国', subject: '国', hasHistorical: true },
    parties: { name: '政党', subject: '政党', hasHistorical: true }
  }
};

const COLUMNS: Record<Lang, { position: string; category: string; historical: string; compatibility: string; yes: string; no: string }> = {
  pt: { position: 'Posição', category: 'Categoria', historical: 'Histórico', compatibility: 'Compatibilidade', yes: 'Sim', no: 'Não' },
  en: { position: 'Position', category: 'Category', historical: 'Historical', compatibility: 'Compatibility', yes: 'Yes', no: 'No' },
  es: { position: 'Posición', category: 'Categoría', historical: 'Histórico', compatibility: 'Compatibilidad', yes: 'Sí', no: 'No' },
  de: { position: 'Platz', category: 'Kategorie', historical: 'Historisch', compatibility: 'Übereinstimmung', yes: 'Ja', no: 'Nein' },
  it: { position: 'Posizione', category: 'Categoria', historical: 'Storico', compatibility: 'Compatibilità', yes: 'Sì', no: 'No' },
  ru: { position: 'Позиция', category: 'Категория', historical: 'Исторический', compatibility: 'Совместимость', yes: 'Да', no: 'Нет' },
  fr: { position: 'Rang', category: 'Catégorie', historical: 'Historique', compatibility: 'Compatibilité', yes: 'Oui', no: 'Non' },
  zh: { position: '排名', category: '类别', historical: '历史', compatibility: '匹配度', yes: '是', no: '否' },
  hi: { position: 'स्थान', category: 'श्रेणी', historical: 'ऐतिहासिक', compatibility: 'अनुकूलता', yes: 'हाँ', no: 'नहीं' },
  ja: { position: '順位', category: '分類', historical: '歴史上', compatibility: '一致度', yes: 'はい', no: 'いいえ' }
};

export interface RankingSheet {
  name: string;
  headers: string[];
  /** Largura de cada coluna, em caracteres. */
  widths: number[];
  rows: { cells: (string | number)[]; category: string }[];
  /** Índice da coluna da categoria, que leva a cor do espectro político dela. */
  categoryColumn: number;
  /** Índice da coluna de compatibilidade (fração, formatada como %). */
  compatibilityColumn: number;
}

/** Uma planilha por tipo de perfil: posição, nome, categoria, histórico (só países e partidos) e compatibilidade. */
export function rankingSheets(ranking: PremiumRanking, lang: Lang): RankingSheet[] {
  const columns = COLUMNS[lang];
  return KINDS.map((kind) => {
    const text = TEXT[lang][kind];
    const headers = [columns.position, text.subject, columns.category, ...(text.hasHistorical ? [columns.historical] : []), columns.compatibility];
    const rows = ranking[kind].map((row: RankingRow, index) => ({
      category: row.category,
      cells: [
        index + 1,
        row.name,
        row.category,
        ...(text.hasHistorical ? [row.historical ? columns.yes : columns.no] : []),
        // Fração: a célula mostra "87,3%" no formato de porcentagem e continua sendo um número que dá para ordenar.
        Math.round(row.compatibility * 10) / 1000
      ]
    }));
    return {
      name: text.name,
      headers,
      widths: text.hasHistorical ? [10, 44, 22, 12, 17] : [10, 44, 22, 17],
      rows,
      categoryColumn: 2,
      compatibilityColumn: headers.length - 1
    };
  });
}

const argb = (hex: string): string => `FF${hex.replace('#', '').toUpperCase()}`;

/**
 * Baixa o ranking completo como planilha (.xlsx), uma aba por tipo. O cabeçalho e as listras usam a cor da categoria do
 * resultado (Sora no cabeçalho, Poppins no corpo) e a coluna de categoria leva a cor do espectro de cada linha.
 * A biblioteca é grande e só carrega quando alguém clica em exportar.
 */
export async function downloadRankingXlsx(ranking: PremiumRanking, lang: Lang, userCategory: string): Promise<void> {
  const { default: ExcelJS } = await import('exceljs');
  const palette = resolveIdeologyColor(userCategory);
  const workbook = new ExcelJS.Workbook();
  workbook.creator = '12 Axes';

  for (const sheet of rankingSheets(ranking, lang)) {
    const worksheet = workbook.addWorksheet(sheet.name, { views: [{ state: 'frozen', ySplit: 1 }] });
    worksheet.columns = sheet.widths.map((width) => ({ width }));

    const header = worksheet.addRow(sheet.headers);
    header.height = 26;
    header.eachCell((cell, column) => {
      cell.font = { name: 'Sora', bold: true, size: 11, color: { argb: 'FFFFFFFF' } };
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: argb(palette.base) } };
      cell.alignment = { vertical: 'middle', horizontal: column - 1 === sheet.compatibilityColumn ? 'right' : 'left', indent: 1 };
    });

    sheet.rows.forEach((row, index) => {
      const line = worksheet.addRow(row.cells);
      line.height = 20;
      const stripe = index % 2 === 0 ? undefined : argb(palette.bg);
      line.eachCell((cell, column) => {
        const own = column - 1 === sheet.categoryColumn ? resolveIdeologyColor(row.category) : null;
        cell.font = { name: 'Poppins', size: 10, bold: own !== null, color: { argb: own ? argb(own.base) : 'FF101010' } };
        const fill = own ? argb(own.bg) : stripe;
        if (fill) cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: fill } };
        cell.alignment = { vertical: 'middle', horizontal: column - 1 === sheet.compatibilityColumn ? 'right' : 'left', indent: 1 };
        if (column - 1 === sheet.compatibilityColumn) cell.numFmt = '0.0%';
      });
    });
  }

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '12axes-ranking.xlsx';
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}
