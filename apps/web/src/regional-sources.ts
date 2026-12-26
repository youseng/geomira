/** Source references by position. Only trusted catalogue IDs are resolved here. */
export const papers: Readonly<Record<string, string>> = {
  'bmo-2015-p2': 'c6h1085434p4794927',
  'bmo-2016-p2': 'c6h1239090p6316969',
  'bmo-2017-p2': 'c6h1441717p8209926',
  'bmo-2018-p1': 'c6h1640635p10335954',
  'bmo-2019-p3': 'c6h1832236p12271234',
  'bmo-2020-p1': 'c6h2326457p18624198',
  'bmo-2021-p1': 'c6h2667345p23111627',
  'bmo-2022-p1': 'c6h2839582p25148246',
  'bmo-2023-p2': 'c6h3069479p27703480',
  'bmo-2024-p1': 'c6h3310556p30571859',
  'bmo-2025-p2': 'c6h3556973',
  'bmo-2026-p3': 'https://hms.gr/43bmo2026/pdf/BMO2026_Problems_All_Languages_Country_Order.pdf',
  'jbmo-2015-p3': 'c6h1106922p5018856',
  'jbmo-2016-p1': 'c6h1263179p6565532',
  'jbmo-2017-p3': 'c6h1468198p8509971',
  'jbmo-2018-p4': 'c6h1661568p10549187',
  'jbmo-2019-p3': 'c6h1861269p12590054',
  'jbmo-2020-p2': 'c6h2266861p17600304',
  'jbmo-2021-p3': 'c6h2607273p22511423',
  'jbmo-2022-p2': 'c6h2874608p25539681',
  'jbmo-2023-p4': 'c6h3098582p28014405',
  'jbmo-2024-p2': 'c6h3347152p31030319',
  'jbmo-2025-p3':
    'https://pregatirematematicaolimpiadejuniori.wordpress.com/wp-content/uploads/2025/07/bulgaria-2025_1-statements.pdf',
  'jbmo-2026-p4': 'https://jbmo2026.ssmr.ro/wp-content/uploads/2026/06/English_JBMO2026.pdf',
  'rmm-2015-p4': 'c6h1058212p4575366',
  'rmm-2016-p1': 'c6h1204356p5938850',
  'rmm-2016-p5': 'c6h1204711p5942512',
  'rmm-2017-p6': 'c6h1389640p7743085',
  'rmm-2018-p1': 'c6h1597669p9926981',
  'rmm-2018-p6': 'c6h1598147p9931685',
  'rmm-2019-p2': 'c6h1789909p11836144',
  'rmm-2020-p1': 'c6h2019173p14186357',
  'rmm-2021-p1': 'c6h2692527p23374851',
  'rmm-2023-p4': 'c6h3025643p27211182',
  'rmm-2024-p5': 'c6h3266702p30041431',
  'rmm-2025-p5': 'c6h3499860p33997554',
  'rmm-2026-p5': 'https://rmms.lbi.ro/rmm2026/pr2/RMM2026-Day2-English.pdf',
};

// PDF page numbers for the start of each paper. The printed page numbers differ.
const igo: Readonly<Record<string, readonly [string, number, number, number]>> = {
  2015: [
    'https://zanayamath.com/wp-content/uploads/sastezania/iranska-olimpiada-po-geometria/iranska-olimpiada-po-geometria-2015-booklet-reshenia.pdf',
    5,
    7,
    9,
  ],
  2016: [
    'https://zanayamath.com/wp-content/uploads/sastezania/iranska-olimpiada-po-geometria/iranska-olimpiada-po-geometria-2016-booklet-reshenia.pdf',
    1,
    3,
    4,
  ],
  2017: [
    'https://zanayamath.com/wp-content/uploads/sastezania/iranska-olimpiada-po-geometria/iranska-olimpiada-po-geometria-2017-booklet-reshenia.pdf',
    1,
    3,
    4,
  ],
  2018: [
    'https://zanayamath.com/wp-content/uploads/sastezania/iranska-olimpiada-po-geometria/iranska-olimpiada-po-geometria-2018-booklet-reshenia.pdf',
    4,
    13,
    22,
  ],
  2019: [
    'https://zanayamath.com/wp-content/uploads/sastezania/iranska-olimpiada-po-geometria/iranska-olimpiada-po-geometria-2019-booklet-reshenia.pdf',
    6,
    18,
    32,
  ],
  2020: ['https://shayantalaei.com/assets/IGO_2020_%20Booklet.pdf', 8, 20, 34],
  2021: ['https://matematickitalent.mk/uploads/books/9FlJO8tjWkO-j_Poio2zEQ.pdf', 8, 22, 34],
  2022: ['https://matematickitalent.mk/uploads/books/48sYNr3KOUuYOe73zsVGnA.pdf', 1, 2, 3],
  2023: ['https://matematickitalent.mk/uploads/books/-8CaoM3RmEWz9oe_vxWVoA.pdf', 6, 16, 26],
  2024: ['https://matematickitalent.mk/uploads/books/R1H7xJ2FEk-4q6zoNaKZIg.pdf', 6, 18, 30],
  2025: ['https://matematickitalent.mk/uploads/books/4XL3PPOMWESry6dLv8ghDQ.pdf', 6, 16, 26],
  2026: ['https://www.obm.org.br/content/uploads/2026/11/Prova_IGO_2026.pdf', 1, 2, 3],
};

export function igoPaper(year: string, kind: string) {
  const edition = igo[year];
  if (!edition) throw new Error('No IGO paper for ' + year);
  const [url, elementary, intermediate, advanced] = edition;
  const page = kind === 'e' ? elementary : kind === 'i' ? intermediate : advanced;
  return url + '#page=' + String(page);
}
