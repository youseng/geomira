/** Source references by position. Only trusted catalogue IDs are resolved here. */
export const papers: Readonly<Record<string, string>> = {
  'bmo-2015-p2': 'https://www.hms.gr/32bmo2015/probl.pdf',
  'bmo-2016-p2': 'https://www.toomates.net/biblioteca/CompendiumBalkanMO.pdf#page=96',
  'bmo-2017-p2': 'https://www.imo-register.org.uk/2017-balkan-report.pdf#page=2',
  'bmo-2018-p1': 'https://bmo2018.dms.rs/wp-content/uploads/2018/05/BMOproblems2018_English.pdf',
  'bmo-2019-p3': 'https://imomath.com/srb/zadaci/2019_bmo_e.pdf',
  'bmo-2020-p1': 'https://bmo2020.ssmr.ro/sites/bmo2020.ssmr.ro/files/BMO_2020_paper_ENG.pdf',
  'bmo-2021-p1': 'https://files.k12mathcontests.com/bmo_2021.pdf',
  'bmo-2022-p1': 'https://www.imo-register.org.uk/2022-balkan-report.pdf#page=6',
  'bmo-2023-p2': 'https://bmo2023.tubitak.gov.tr/assets/files/BMO_2023_English.pdf',
  'bmo-2024-p1': 'https://bmo2024.org/wp-content/uploads/2024/05/BOM_english.pdf',
  'bmo-2025-p2': 'https://bmo2025.pmf.unsa.ba/wp-content/uploads/2025/04/BMO2025-Problems.pdf',
  'bmo-2026-p3':
    'https://www.hms.gr/43bmo2026/pdf/BMO2026_Problems_All_Languages_Country_Order.pdf',
  'jbmo-2015-p3':
    'https://pregatirematematicaolimpiadejuniori.wordpress.com/wp-content/uploads/2016/07/problems-english-jbmo2015.pdf',
  'jbmo-2016-p1':
    'https://pregatirematematicaolimpiadejuniori.wordpress.com/wp-content/uploads/2016/07/jbmo_2016_paper_eng1.pdf',
  'jbmo-2017-p3':
    'https://pregatirematematicaolimpiadejuniori.wordpress.com/wp-content/uploads/2017/06/jbmo_english.pdf',
  'jbmo-2018-p4':
    'https://pregatirematematicaolimpiadejuniori.wordpress.com/wp-content/uploads/2018/06/problems_template.pdf',
  'jbmo-2019-p3':
    'https://cdn.b3web.xyz/web/cms/optimizedJBMO_2019_Problems_English.pdf1561380920.pdf',
  'jbmo-2020-p2': 'https://armaganka.org.mk/uploads/books/G5zTTdXtq06vKsmMoKhaZg.pdf',
  'jbmo-2021-p3': 'https://jbmo2021.ance.gov.md/problems.pdf#page=3',
  'jbmo-2022-p2':
    'https://pregatirematematicaolimpiadejuniori.wordpress.com/wp-content/uploads/2022/06/jbmo-2022-problems.pdf',
  'jbmo-2023-p4': 'https://files.k12mathcontests.com/jbmo_2023.pdf',
  'jbmo-2024-p2': 'https://jbmo2024.tubitak.gov.tr/assets/files/JBMO_2024_English.pdf',
  'jbmo-2025-p3': 'https://jbmo2025.1c.mk/sites/template/docs/0c27280bc9d65f05f7291770acb62786.pdf',
  'jbmo-2026-p4': 'https://jbmo2026.ssmr.ro/wp-content/uploads/2026/06/English_JBMO2026.pdf',
  'rmm-2015-p4': 'https://www.zyymat.com/wp-content/uploads/2015/03/rmm-2015-day2.pdf',
  'rmm-2016-p1': 'https://rmms.lbi.ro/rmm2016/pr/RMM2016-Day1-English.pdf',
  'rmm-2016-p5': 'https://rmms.lbi.ro/rmm2016/pr2/RMM2016-Day2-English.pdf',
  'rmm-2017-p6': 'https://rmms.lbi.ro/rmm2017/pr2/RMM2017-Day2-English.pdf',
  'rmm-2018-p1': 'https://rmms.lbi.ro/rmm2018/pr/RMM2018-Day1-English.pdf',
  'rmm-2018-p6': 'https://rmms.lbi.ro/rmm2018/pr2/RMM2018-Day2-English.pdf#page=5',
  'rmm-2019-p2': 'https://imomath.com/srb/zadaci/2019_rmm_e.pdf',
  'rmm-2020-p1': 'https://bmos.ukmt.org.uk/home/rmm-2020-day1.pdf',
  'rmm-2021-p1': 'https://rmms.lbi.ro/rmm2021/pr1/RMM2021-Day1-English.pdf',
  'rmm-2023-p4': 'https://rmms.lbi.ro/rmm2023/pr2/RMM2023-Day2-English.pdf',
  'rmm-2024-p5': 'https://rmms.lbi.ro/rmm2024/pr2/RMM2024-Day2-English.pdf',
  'rmm-2025-p5': 'https://rmms.lbi.ro/rmm2025/pr2/RMM2025-Day2-English.pdf',
  'rmm-2026-p5': 'https://rmms.lbi.ro/rmm2026/pr2/RMM2026-Day2-English.pdf',
};

// Some organisers publish a combined problem and solution booklet.
// The UK team reports also discuss solutions next to the competition paper.
export const includesSolutions: ReadonlySet<string> = new Set([
  'bmo-2016-p2',
  'bmo-2017-p2',
  'bmo-2020-p1',
  'bmo-2022-p1',
  'jbmo-2020-p2',
  'jbmo-2021-p3',
  'rmm-2018-p1',
  'rmm-2018-p6',
]);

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
