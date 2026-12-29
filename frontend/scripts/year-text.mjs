// Passa para o idioma do site os trechos em português de lifespan/period ("a.C.", "d.C.", "presente").
// Texto já traduzido passa intacto. Espelho de backend/.../service/YearText.java.
const WORDS = {
  en: ['BC', 'AD', 'present', 'c.', 'March–May 1871', '5th century–c. 524'],
  es: ['a. C.', 'd. C.', '', 'c.', 'marzo–mayo de 1871', 'siglo V–c. 524'],
  de: ['v. Chr.', 'n. Chr.', 'heute', 'c.', 'März–Mai 1871', '5. Jh.–c. 524'],
  it: ['a.C.', 'd.C.', 'oggi', 'c.', 'marzo–maggio 1871', 'V secolo–c. 524'],
  ru: ['до н. э.', 'н. э.', 'н. в.', 'ок.', 'март–май 1871', 'V век–ок. 524'],
  fr: ['av. J.-C.', 'apr. J.-C.', '', 'v.', 'mars–mai 1871', 'Ve siècle–v. 524'],
  zh: ['公元前', '公元', '至今', '约', '1871年3月–5月', '5世纪–约524'],
  hi: ['ई.पू.', 'ई.', 'वर्तमान', 'लगभग', 'मार्च–मई 1871', '5वीं सदी–लगभग 524'],
  ja: ['前', '後', '現在', '頃', '1871年3月–5月', '5世紀–524頃'],
};

export function yearText(text, lang) {
  const words = WORDS[lang];
  if (!words || !text) return text;
  const [bc, ad, present, circa, paris, mazdak] = words;
  if (text === 'março–maio de 1871') return paris;
  // Sem tradução no idioma, o texto herdado vem já em inglês: volta para as marcas de origem antes de converter.
  if (lang !== 'en') {
    if (text === '5th century–c. 524') return mazdak;
    text = text.replace(/\bBCE?\b/g, 'a.C.').replace(/\b(?:AD|CE)\b/g, 'd.C.').replace(/\bpresent\b/g, 'presente');
  }
  if (text.startsWith('séc. V')) return mazdak;
  const result = text.replace('presente', present);
  if (lang !== 'zh' && lang !== 'ja') {
    return result.replaceAll('a.C.', bc).replaceAll('d.C.', ad).replaceAll('c. ', `${circa} `);
  }
  // Em chinês e japonês a marca vem antes do ano; num intervalo só a.C., uma vez no começo.
  const onlyOneMark = result.endsWith(' a.C.') && result.indexOf('a.C.') === result.lastIndexOf('a.C.') && !result.includes('d.C.');
  const marked = onlyOneMark
    ? bc + result.slice(0, -' a.C.'.length)
    : result.replace(/([\d/]+) ([ad])\.C\./g, (_, year, era) => (era === 'a' ? bc : ad) + year);
  // Em japonês o "頃" vem depois do ano.
  return lang === 'ja' ? marked.replace(/c\. ([前後]?[\d/]+)/g, `$1${circa}`) : marked.replaceAll('c. ', circa);
}

// Volta as marcas de qualquer idioma para a.C./d.C., para quem precisa ler o ano.
export const normalizeEra = (text) => text
  .replace(/d\. C\.|AD\b|n\. Chr\.|apr\. J\.-C\.|(?<!до )н\. э\.|公元(?!前)|ई\.(?!पू)|後(?=\d)/g, 'd.C.')
  .replace(/a\. C\.|BC\b|v\. Chr\.|av\. J\.-C\.|до н\. э\.|公元前|ई\.पू\.|前(?=\d)/g, 'a.C.');
