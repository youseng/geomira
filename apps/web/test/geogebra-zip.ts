import { crc32, deflateRawSync } from 'node:zlib';

export const xml =
  '<?xml version="1.0" encoding="utf-8"?>\n<geogebra><title>Γ, ∠ABC, 円</title></geogebra>';
const target = 'geogebra.xml';

// ZIP fixtures use Node's independent CRC and deflate implementation. No reader code is imported
// into the writer. Tests can vary fields that ordinary writers always fill consistently.
export interface FileSpec {
  name?: string;
  contents?: string | Buffer;
  method?: number;
  flags?: number;
  descriptor?: 'signed' | 'plain';
  extra?: Buffer;
  localExtra?: Buffer;
  packed?: Buffer;
  size?: number;
  checksum?: number;
}

export function field(id: number, body: Buffer) {
  const header = Buffer.alloc(4);
  header.writeUInt16LE(id);
  header.writeUInt16LE(body.length, 2);
  return Buffer.concat([header, body]);
}

function entry(spec: FileSpec, offset: number) {
  const name = Buffer.from(spec.name ?? target);
  const contents = spec.contents ?? xml;
  const raw = typeof contents === 'string' ? Buffer.from(contents) : contents;
  const method = spec.method ?? 8;
  const data = spec.packed ?? (method === 8 ? deflateRawSync(raw) : raw);
  const extra = spec.extra ?? Buffer.alloc(0);
  const localExtra = spec.localExtra ?? extra;
  const common = Buffer.alloc(24);
  common.writeUInt16LE(20);
  common.writeUInt16LE((spec.flags ?? 0) | (spec.descriptor ? 8 : 0), 2);
  common.writeUInt16LE(method, 4);
  common.writeUInt32LE(spec.checksum ?? crc32(raw), 10);
  common.writeUInt32LE(data.length, 14);
  common.writeUInt32LE(spec.size ?? raw.length, 18);
  common.writeUInt16LE(name.length, 22);

  const header = Buffer.alloc(30);
  header.writeUInt32LE(0x04034b50);
  common.copy(header, 4);
  header.writeUInt16LE(localExtra.length, 28);
  const trailer = Buffer.alloc(spec.descriptor ? (spec.descriptor === 'signed' ? 16 : 12) : 0);
  if (spec.descriptor) {
    header.fill(0, 14, 26);
    if (trailer.length === 16) trailer.writeUInt32LE(0x08074b50);
    common.copy(trailer, trailer.length - 12, 10, 22);
  }

  const metadata = Buffer.alloc(46);
  metadata.writeUInt32LE(0x02014b50);
  metadata.writeUInt16LE(0x0314, 4);
  common.copy(metadata, 6);
  metadata.writeUInt16LE(extra.length, 30);
  metadata.writeUInt32LE(offset, 42);
  return {
    local: Buffer.concat([header, name, localExtra, data, trailer]),
    directory: Buffer.concat([metadata, name, extra]),
  };
}

export function zip(files: FileSpec[] = [{}], comment = Buffer.alloc(0)) {
  let offset = 0;
  const entries = files.map((spec) => {
    const item = entry(spec, offset);
    offset += item.local.length;
    return item;
  });
  // A legal directory order independent of physical file order.
  const dirs = Buffer.concat(entries.map((item) => item.directory).reverse());
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(dirs.length, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(comment.length, 20);
  return Buffer.concat([...entries.map((item) => item.local), dirs, end, comment]);
}
