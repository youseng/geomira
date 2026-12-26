/** National competitions and selection tests. The citation comes from the bundled file. */
export const nationalCollections = [
  ['usamo', 'USAMO'],
  ['usatst', 'USA TST'],
  ['tstst', 'USA TSTST'],
  ['chinatst', 'China TST'],
  ['cmo', 'CMO'],
  ['vntst', 'Vietnam TST'],
  ['irantst', 'Iran TST'],
] as const;

/** Malaysia is a single switchable family. Its papers have independent numbering. */
export const malaysiaCollections = [
  ['mytst', 'Malaysian IMO TST'],
  ['msst', 'Malaysian Squad Selection Test'],
  ['jom', 'JOM'],
  ['mapmo', 'Malaysian APMO Camp Selection Test'],
] as const;

export function malaysiaEvent(code: string) {
  return malaysiaCollections.some(([value]) => value === code);
}

const aliases: Readonly<Record<string, string>> = {
  usamo: 'USA Mathematical Olympiad',
  usatst: 'USA IMO Team Selection Test',
  tstst: 'USA Team Selection Test Selection Test',
  chinatst: 'China Chinese Team Selection Test CTST',
  cmo: 'China Chinese Mathematical Olympiad',
  vntst: 'Vietnam Vietnamese Team Selection Test VNTST',
  irantst: 'Iran Iranian Team Selection Test',
  mytst: 'Malaysia Malaysian IMO Team Selection Test',
  msst: 'Malaysia Malaysian Squad Selection Test SST',
  jom: 'Malaysia Junior Olympiad of Mathematics',
  mapmo: 'Malaysia Malaysian APMO Camp Selection Test',
};

export function nationalDetails(id: string, source: string) {
  const [, collection, year, number] = /^([a-z]+)-(\d{4})-p([1-9]\d?)$/u.exec(id) ?? [];
  const item = [...nationalCollections, ...malaysiaCollections].find(
    ([code]) => code === collection,
  );
  if (!item || !collection || !year || !number) throw new Error('Unexpected contest file ' + id);
  const paper = /^# Source: (https:\/\/[a-z0-9.-]+\/\S+)$/mu.exec(source)?.[1];
  if (!paper) throw new Error('Missing paper for ' + id);
  const event = collection === 'usamo' && year === '2020' ? 'USOMO' : item[1];
  const title = [event, year, 'P' + number].join(' ');
  const keywords = [collection, item[1], aliases[collection]].join(' ');
  return { id, title, collection, year, number, level: '', keywords, paper };
}
