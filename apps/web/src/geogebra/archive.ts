import { crc32 } from '@geomira/export/png';

export const MAX_GGB_BYTES = 16 * 1024 * 1024;
const MAX_XML_BYTES = 8 * 1024 * 1024;
const TARGET = 'geogebra.xml';
const ZIP64 = 'ZIP64 is not supported. Save the .ggb file as a standard ZIP archive.';
const SPLIT = 'Choose a complete .ggb file. Split ZIP archives are not supported.';
const ENCRYPTED = 'Encrypted .ggb files are not supported. Save a copy without encryption.';
const DAMAGED = 'The .ggb ZIP archive is damaged or incomplete.';
const AMBIGUOUS = 'The .ggb file must have just one unambiguous geogebra.xml at its root.';
const TOO_LARGE = 'The uncompressed geogebra.xml exceeds the 8 MiB limit.';
const SIZE_ERROR = 'The size of geogebra.xml does not match the ZIP directory.';

function check(ok: boolean, message = DAMAGED): asserts ok {
  if (!ok) throw new Error(message);
}

interface Directory {
  start: number;
  end: number;
  count: number;
}

interface Sizes {
  crc: number;
  packed: number;
  size: number;
}

interface Entry extends Sizes {
  name: string;
  nameAt: number;
  nameLength: number;
  flags: number;
  method: number;
  local: number;
  next: number;
}

interface DocumentEntry extends Sizes {
  method: number;
  data: Uint8Array<ArrayBuffer>;
}

// Require a literal root name and reject competing spellings that another reader
// could resolve to the same file.
function documentName(name: string): boolean {
  check(name.length > 0 && !name.includes('\0'), 'The .ggb ZIP contains an invalid file name.');
  if (name === TARGET) return true;
  for (const part of name.normalize('NFKC').toLowerCase().split(/[/\\]/u)) {
    check(!/^\s*geogebra\.xml[.\s]*$/u.test(part), AMBIGUOUS);
  }
  return false;
}

/** ZIP32 only. Unsigned 32-bit lengths and offsets cannot overflow JS integer arithmetic. */
class Archive {
  private readonly bytes: Uint8Array<ArrayBuffer>;
  private readonly view: DataView;
  private readonly names = new TextDecoder('utf-8', { ignoreBOM: true });

  constructor(input: Uint8Array) {
    // Keep the caller's exact byte window stable during asynchronous decompression.
    this.bytes = new Uint8Array(input);
    this.view = new DataView(this.bytes.buffer);
  }

  private u16(at: number) {
    return this.view.getUint16(at, true);
  }

  private u32(at: number) {
    return this.view.getUint32(at, true);
  }

  private directory(): Directory {
    const last = this.bytes.length - 22;
    // The end record can have a comment with a 16-bit length.
    for (let at = last; at >= Math.max(0, last - 0xffff); at--) {
      if (this.u32(at) !== 0x06054b50 || at + this.u16(at + 20) !== last) continue;
      const count = this.u16(at + 10);
      const start = this.u32(at + 16);
      const length = this.u32(at + 12);
      check(count !== 0xffff && start !== 0xffffffff && length !== 0xffffffff, ZIP64);
      check(at < 20 || this.u32(at - 20) !== 0x07064b50, ZIP64);
      if (start + length !== at) continue;
      check(this.u16(at + 4) === 0 && this.u16(at + 6) === 0, SPLIT);
      check(this.u16(at + 8) === count && count * 46 <= length);
      return { start, end: at, count };
    }
    throw new Error('Choose a complete .ggb file containing a ZIP archive.');
  }

  private extras(start: number, end: number, name: string) {
    let at = start;
    while (at < end) {
      check(at + 4 <= end);
      const tag = this.u16(at);
      const next = at + 4 + this.u16(at + 2);
      check(next <= end);
      check(tag !== 1, ZIP64);
      check(tag !== 0x9901 && tag !== 0x0017, ENCRYPTED);
      // Info-ZIP Unicode Path can supply a second name for the same local record.
      if (tag === 0x7075) {
        check(at + 9 <= next);
        const alt = this.names.decode(this.bytes.subarray(at + 9, next));
        check(documentName(alt) === (name === TARGET), AMBIGUOUS);
      }
      at = next;
    }
  }

  private central(at: number, end: number): Entry {
    check(at + 46 <= end && this.u32(at) === 0x02014b50);
    const flags = this.u16(at + 8);
    const method = this.u16(at + 10);
    const crc = this.u32(at + 16);
    const packed = this.u32(at + 20);
    const size = this.u32(at + 24);
    const nameAt = at + 46;
    const nameLength = this.u16(at + 28);
    const afterExtras = nameAt + nameLength + this.u16(at + 30);
    const next = afterExtras + this.u16(at + 32);
    const local = this.u32(at + 42);
    check(next <= end);
    check(size !== 0xffffffff && packed !== 0xffffffff && local !== 0xffffffff, ZIP64);
    check(this.u16(at + 34) === 0, SPLIT);
    check((flags & 0x2041) === 0, ENCRYPTED);
    // Deflate options, data descriptor and UTF-8 names are the supported ZIP flags.
    check((flags & ~0x080e) === 0, 'This .ggb file uses unsupported ZIP options.');
    const name = this.names.decode(this.bytes.subarray(nameAt, nameAt + nameLength));
    this.extras(nameAt + nameLength, afterExtras, name);
    if (documentName(name)) {
      const attrs = this.u32(at + 38);
      const type = attrs >>> 28;
      check(
        (attrs & 0x10) === 0 && (type === 0 || type === 8),
        'geogebra.xml must be a regular file.',
      );
      check(method === 0 || method === 8, 'Unsupported ZIP compression for geogebra.xml.');
      check(size <= MAX_XML_BYTES, TOO_LARGE);
    }
    check(method !== 0 || size === packed);
    return { name, nameAt, nameLength, flags, method, crc, packed, size, local, next };
  }

  // The CRC and sizes share a layout in a local header and a trailing descriptor.
  private matches(at: number, file: Sizes, placeholder = false): boolean {
    const crc = this.u32(at);
    const packed = this.u32(at + 4);
    const size = this.u32(at + 8);
    return (
      (crc === file.crc || (placeholder && crc === 0)) &&
      (packed === file.packed || (placeholder && packed === 0)) &&
      (size === file.size || (placeholder && size === 0))
    );
  }

  private descriptorEnd(at: number, limit: number, file: Sizes) {
    // Java prefixes the descriptor with a signature. Other writers omit it. A CRC
    // can itself equal the signature, so check the entire descriptor before deciding.
    if (at + 16 <= limit && this.u32(at) === 0x08074b50 && this.matches(at + 4, file)) {
      return at + 16;
    }
    check(at + 12 <= limit && this.matches(at, file));
    return at + 12;
  }

  private local(file: Entry, limit: number) {
    const at = file.local;
    check(at + 30 <= limit && this.u32(at) === 0x04034b50);
    check(this.u16(at + 6) === file.flags && this.u16(at + 8) === file.method);
    const described = (file.flags & 8) !== 0;
    check(this.matches(at + 14, file, described));
    const nameAt = at + 30;
    check(this.u16(at + 26) === file.nameLength);
    const start = nameAt + file.nameLength + this.u16(at + 28);
    const end = start + file.packed;
    check(end <= limit);
    for (let i = 0; i < file.nameLength; i++) {
      check(this.bytes[nameAt + i] === this.bytes[file.nameAt + i]);
    }
    this.extras(nameAt + file.nameLength, start, file.name);
    return { start, end, next: described ? this.descriptorEnd(end, limit, file) : end };
  }

  document() {
    const dir = this.directory();
    const entries: Entry[] = [];
    let at = dir.start;
    for (let i = 0; i < dir.count; i++) {
      const entry = this.central(at, dir.end);
      entries.push(entry);
      at = entry.next;
    }
    check(at === dir.end);
    // A directory can reorder members. Visit local headers once in physical order.
    // Reject shared offsets before re-reading their extra fields, and reject gaps
    // where an unindexed copy of the document could hide.
    let next = 0;
    let doc: DocumentEntry | undefined;
    for (const entry of entries.sort((a, b) => a.local - b.local)) {
      check(entry.local === next);
      const local = this.local(entry, dir.start);
      next = local.next;
      if (entry.name === TARGET) {
        check(!doc, AMBIGUOUS);
        doc = { ...entry, data: this.bytes.subarray(local.start, local.end) };
      }
    }
    check(next === dir.start);
    check(doc !== undefined, 'The .ggb archive has no geogebra.xml at its root.');
    return { doc, customTools: entries.some((entry) => entry.name === 'geogebra_macro.xml') };
  }
}

function inflater(): DecompressionStream {
  try {
    return new DecompressionStream('deflate-raw');
  } catch {
    throw new Error('This browser cannot unpack compressed .ggb files. Try a newer browser.');
  }
}

async function inflate(file: DocumentEntry): Promise<Uint8Array> {
  // Small input chunks keep a high expansion ratio from filling the stream queue
  // before the first size check. Never collect an unbounded decompression result.
  let position = 0;
  const source = new ReadableStream<BufferSource>({
    pull(controller) {
      const end = Math.min(position + 2048, file.data.length);
      if (position < end) controller.enqueue(file.data.subarray(position, end));
      position = end;
      if (position === file.data.length) controller.close();
    },
  });
  const reader = source.pipeThrough(inflater()).getReader();
  const output = new Uint8Array(file.size);
  let written = 0;
  for (;;) {
    const chunk = await reader.read().catch(() => {
      throw new Error('The compressed geogebra.xml data is damaged.');
    });
    if (chunk.done) break;
    const end = written + chunk.value.byteLength;
    if (end > output.length) {
      await reader.cancel();
      throw new Error(end > MAX_XML_BYTES ? TOO_LARGE : SIZE_ERROR);
    }
    output.set(chunk.value, written);
    written = end;
  }
  check(written === output.length, SIZE_ERROR);
  return output;
}

/** Extract only the construction text. Never open scripts, macros or embedded media. */
export async function readArchive(bytes: Uint8Array, onCustomTools?: () => void): Promise<string> {
  check(bytes.byteLength <= MAX_GGB_BYTES, 'Choose a .ggb file no larger than 16 MiB.');
  const { doc, customTools } = new Archive(bytes).document();
  const contents = doc.method === 0 ? doc.data : await inflate(doc);
  check(crc32(contents) === doc.crc, 'The geogebra.xml checksum (CRC) does not match.');
  if (customTools) onCustomTools?.();
  try {
    return new TextDecoder('utf-8', { fatal: true }).decode(contents);
  } catch {
    throw new Error('geogebra.xml must contain valid UTF-8 text.');
  }
}
