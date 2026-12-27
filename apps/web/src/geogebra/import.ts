import type { Registry } from '@geomira/kernel/registry';
import { MAX_GGB_BYTES, readArchive } from './archive';
import { convert, type GeoGebraImport } from './convert';
import { readWorksheet } from './worksheet';

export { MAX_GGB_BYTES };
export type { GeoGebraImport };

/** Read in the browser. This has no access to the editor, storage or file handles. */
export async function importGeoGebra(file: File, registry: Registry): Promise<GeoGebraImport> {
  if (file.size > MAX_GGB_BYTES) throw new Error('Choose a .ggb file up to 16 MiB.');
  const xml = await readArchive(new Uint8Array(await file.arrayBuffer()));
  return convert(readWorksheet(xml), registry, file.name.replace(/\.ggb$/iu, ''));
}
