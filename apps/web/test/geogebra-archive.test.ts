import { crc32, deflateRawSync } from 'node:zlib';
import { describe, expect, it, vi } from 'vitest';
import { MAX_GGB_BYTES, readArchive } from '../src/geogebra/archive';
import { field, xml, zip } from './geogebra-zip';

const maxXml = 8 * 1024 * 1024;
const target = 'geogebra.xml';

function directory(bytes: Buffer) {
  return bytes.readUInt32LE(bytes.length - 6);
}

describe('GeoGebra ZIP members', () => {
  it('reads a stored UTF-8 file from an offset view, strips its BOM and preserves line endings', async () => {
    const doc = xml.replace('\n', '\r\n');
    const bytes = zip([{ contents: '\ufeff' + doc, method: 0 }]);
    const padded = Buffer.concat([Buffer.alloc(37), bytes, Buffer.alloc(9)]);
    expect(await readArchive(padded.subarray(37, 37 + bytes.length))).toBe(doc);
  });

  it('reads raw deflate with different local and directory extras, comments and other members', async () => {
    const bytes = zip(
      [
        { name: 'figures/π.png', flags: 0x800, method: 0, contents: Buffer.from([255, 254]) },
        {
          flags: 0x802,
          extra: field(0x5455, Buffer.alloc(5)),
          localExtra: field(0x5455, Buffer.alloc(9)),
        },
        { name: 'geogebra_defaults2d.xml', contents: '<other/>' },
      ],
      Buffer.from('text \x50\x4b\x05\x06 in a comment'),
    );
    expect(await readArchive(bytes)).toBe(xml);
    expect(await readArchive(zip([{}], Buffer.alloc(65535)))).toBe(xml);
  });

  it.each(['signed', 'plain'] as const)(
    'accepts a %s data descriptor after raw deflate',
    async (descriptor) => {
      const bytes = zip([
        { name: 'geogebra_thumbnail.png', descriptor, contents: Buffer.alloc(0) },
        { descriptor, flags: 0x800 },
        { name: 'geogebra_macro.xml', method: 0, descriptor },
      ]);
      expect(await readArchive(bytes)).toBe(xml);
    },
  );

  it('returns text unchanged and never unpacks scripts or irrelevant compressed data', async () => {
    const markup = '<geogebra><javascript>throw 0</javascript></geogebra>';
    const bytes = zip([
      { name: 'geogebra_javascript.js', method: 0, contents: 'throw 0' },
      { name: 'image.png', packed: Buffer.from([7]), size: 512 * 1024 * 1024 },
      { contents: markup },
    ]);
    expect(await readArchive(bytes)).toBe(markup);
  });

  it('keeps compressed input stable when the caller reuses its buffer', async () => {
    const bytes = zip();
    const pending = readArchive(bytes);
    bytes.fill(0);
    expect(await pending).toBe(xml);
  });

  it('keeps stored XML usable when the browser lacks raw deflate', async () => {
    vi.stubGlobal('DecompressionStream', undefined);
    try {
      expect(await readArchive(zip([{ method: 0 }]))).toBe(xml);
      await expect(readArchive(zip())).rejects.toThrow(/browser/i);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('one unambiguous XML document at the root', () => {
  it('requires a root geogebra.xml', async () => {
    for (const files of [[], [{ name: 'nested/geogebra.xml' }], [{ name: 'geogebra_macro.xml' }]]) {
      await expect(readArchive(zip(files))).rejects.toThrow(/geogebra\.xml/i);
    }
  });

  it.each([
    target,
    './geogebra.xml',
    'GEOGEBRA.XML',
    'dir/../geogebra.xml',
    '/geogebra.xml',
    'geogebra.xml\x00.txt',
    '.\\geogebra.xml',
  ])('rejects another entry named %s', async (name) => {
    await expect(readArchive(zip([{}, { name }]))).rejects.toThrow(/geogebra\.xml|name/i);
  });

  it('does not allow a Unicode path extra field to alias the target', async () => {
    const name = 'textfile.txt';
    const path = Buffer.concat([Buffer.alloc(5), Buffer.from(target)]);
    path[0] = 1;
    path.writeUInt32LE(crc32(name), 1);
    const bytes = zip([{ name, extra: field(0x7075, path) }, {}]);
    await expect(readArchive(bytes)).rejects.toThrow(/name|ambiguous/i);
  });

  it('rejects a directory or symbolic link masquerading as the document', async () => {
    for (const attr of [0x10, 0xa1ff0000]) {
      const bytes = zip();
      bytes.writeUInt32LE(attr, directory(bytes) + 38);
      await expect(readArchive(bytes)).rejects.toThrow(/geogebra\.xml/i);
    }
  });
});

describe('ZIP bounds and integrity', () => {
  it('rejects non-ZIP, truncated and trailing bytes', async () => {
    const bytes = zip();
    for (const malformed of [
      Buffer.alloc(0),
      Buffer.from(xml),
      bytes.subarray(0, -1),
      Buffer.concat([bytes, Buffer.alloc(1)]),
    ]) {
      await expect(readArchive(malformed)).rejects.toThrow(/ZIP|\.ggb/i);
    }
  });

  it('rejects invalid offsets, counts, bounds, record signatures and extra fields', async () => {
    const valid = zip();
    const at = directory(valid);
    const end = valid.length - 22;
    for (const index of [
      0,
      26,
      28,
      at,
      at + 28,
      at + 30,
      at + 32,
      at + 42,
      end,
      end + 8,
      end + 10,
      end + 12,
      end + 16,
      end + 20,
    ]) {
      const bytes = Buffer.from(valid);
      bytes.writeUInt16LE(0xfefe, index);
      await expect(readArchive(bytes)).rejects.toThrow(/ZIP|\.ggb/i);
    }
    const extra = Buffer.from([0x55, 0x54, 5, 0, 9]);
    await expect(readArchive(zip([{ extra }]))).rejects.toThrow(/ZIP|\.ggb/i);
  });

  it('rejects inconsistent names, methods, flags, CRC, sizes and descriptors', async () => {
    const valid = zip();
    for (const index of [6, 8, 14, 18, 22, 30]) {
      const bytes = Buffer.from(valid);
      bytes[index] = bytes.readUInt8(index) ^ 2;
      await expect(readArchive(bytes)).rejects.toThrow(/ZIP|\.ggb/i);
    }
    const signed = zip([{ descriptor: 'signed' }]);
    signed.writeUInt32LE(10, directory(signed) - 8);
    await expect(readArchive(signed)).rejects.toThrow(/ZIP|\.ggb/i);
  });

  it('rejects an unindexed local record or overlapping members', async () => {
    const bytes = zip([{}, { name: 'extra' }]);
    const at = directory(bytes);
    const next = at + 46 + 'extra'.length;
    const orphan = Buffer.concat([bytes.subarray(0, at), bytes.subarray(next)]);
    orphan.writeUInt16LE(1, orphan.length - 14);
    orphan.writeUInt16LE(1, orphan.length - 12);
    orphan.writeUInt32LE(46 + target.length, orphan.length - 10);
    await expect(readArchive(orphan)).rejects.toThrow(/ZIP|\.ggb/i);
    const length = at - 30 - target.length;
    const overlap = zip([{}, { name: 'extra' }]);
    overlap.writeUInt32LE(length, 18);
    overlap.writeUInt32LE(length, next + 20);
    await expect(readArchive(overlap)).rejects.toThrow(/ZIP|\.ggb/i);
  });

  it('rejects distinct directory records pointing to one local header', async () => {
    const resource = { name: 'image.png', localExtra: field(0x5455, Buffer.alloc(9)) };
    const bytes = zip([resource, resource, {}]);
    const second = directory(bytes) + 46 + target.length;
    bytes.writeUInt32LE(0, second + 42);
    await expect(readArchive(bytes)).rejects.toThrow(/ZIP|\.ggb/i);
  });

  it('rejects encrypted and split archives and unsupported compression', async () => {
    for (const flags of [1, 0x40, 0x2000]) {
      await expect(readArchive(zip([{ flags }]))).rejects.toThrow(/encrypt/i);
    }
    for (const index of [zip().length - 18, zip().length - 16, directory(zip()) + 34]) {
      const split = zip();
      split.writeUInt16LE(1, index);
      await expect(readArchive(split)).rejects.toThrow(/disk|split|volume/i);
    }
    await expect(readArchive(zip([{ method: 12 }]))).rejects.toThrow(/compress/i);
  });

  it('rejects ZIP64 sentinels and ZIP64 extras in either header', async () => {
    const extra = field(1, Buffer.alloc(16));
    for (const spec of [{ extra }, { localExtra: extra }, { size: 0xffffffff }]) {
      await expect(readArchive(zip([spec]))).rejects.toThrow(/ZIP64/i);
    }
    const bytes = zip();
    bytes.writeUInt32LE(0xffffffff, bytes.length - 6);
    await expect(readArchive(bytes)).rejects.toThrow(/ZIP64/i);
  });

  it('rejects damaged compressed data, incorrect output size, bad CRC and invalid UTF-8', async () => {
    await expect(readArchive(zip([{ packed: Buffer.from([7]) }]))).rejects.toThrow(/compress/i);
    await expect(readArchive(zip([{ size: 320 }]))).rejects.toThrow(/size/i);
    for (const method of [0, 8]) {
      await expect(readArchive(zip([{ method, checksum: 0 }]))).rejects.toThrow(/CRC|checksum/i);
      await expect(
        readArchive(zip([{ method, contents: Buffer.from([0xc0, 0xaf]) }])),
      ).rejects.toThrow(/UTF-8/i);
    }
  });
});

describe('archive and inflated XML limits', () => {
  it('rejects oversized archives before reading any metadata', async () => {
    expect(MAX_GGB_BYTES).toBe(16 * 1024 * 1024);
    await expect(readArchive(new Uint8Array(MAX_GGB_BYTES + 1))).rejects.toThrow(/16 MiB/);
  });

  it('allows 8 MiB, bounds declared sizes and detects overruns while streaming', async () => {
    const contents = Buffer.alloc(maxXml, 65);
    const result = await readArchive(zip([{ contents }]));
    expect(result).toHaveLength(maxXml);
    await expect(readArchive(zip([{ size: maxXml + 1 }]))).rejects.toThrow(/8 MiB/);
    const packed = deflateRawSync(Buffer.alloc(maxXml + 1));
    await expect(readArchive(zip([{ packed, size: maxXml }]))).rejects.toThrow(/8 MiB/);
    await expect(readArchive(zip([{ packed, size: 1 }]))).rejects.toThrow(/size/i);
  });
});

it('recognizes a bundled custom-tool file without inflating its contents', async () => {
  const data = zip([
    { name: 'geogebra_macro.xml', packed: Buffer.from([7]), size: 512 * 1024 * 1024 },
    { contents: xml },
  ]);
  const notice = vi.fn();
  expect(await readArchive(data, notice)).toBe(xml);
  expect(notice).toHaveBeenCalledOnce();
  const ordinary = vi.fn();
  expect(await readArchive(zip([{ contents: xml }]), ordinary)).toBe(xml);
  expect(ordinary).not.toHaveBeenCalled();
});
