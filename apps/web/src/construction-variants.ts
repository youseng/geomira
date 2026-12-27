/// <reference types="vite/client" />
/** Extra constructions of one problem. They travel in both builds and share one search result. */
import type { Meta } from '@geomira/kernel/document';
import { CONTEST_EXAMPLES } from './examples';
import { sizeChoices } from './contest-families';
import { returningPaths } from './contest-orbits';
import type { Entry } from './example-index';

const files = import.meta.glob<string>('../../../examples/variants/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});

function alternative([path, text]: [string, string]) {
  const id = path.replace(/^.*\/|\.geo$/gu, '');
  const [problem] = id.split('--');
  const [label, caption] = Array.from(text.matchAll(/^# (.+)$/gmu), (m) => m[1]);
  if (!problem || !label || !caption) throw new Error('Missing construction details for ' + path);
  return { id, problem, text, label, caption };
}

export const CONSTRUCTIONS = [
  ...Object.entries(files).map(alternative),
  ...sizeChoices(CONTEST_EXAMPLES),
  ...returningPaths(CONTEST_EXAMPLES),
];
export type Construction = (typeof CONSTRUCTIONS)[number];

/** Keep the paper identity and lesson link. Placement warnings belong to the particular drawing. */
export function previewOf(entry: Entry, option: Construction | undefined): Entry {
  return option && option.problem === entry.id
    ? { ...entry, text: option.text, caption: option.caption, moved: undefined, multiple: false }
    : entry;
}

/**
 * Read guidance only from the bundle. Saving can move commands and their
 * comments ahead of the opening label, so match the pair wherever it occurs.
 */
export function constructionGuide(id: string, meta: Meta) {
  const lines = meta.comments?.flatMap((c) => c.lines.map((s) => s.trim()));
  if (!lines) return undefined;
  return CONSTRUCTIONS.find(
    (v) =>
      v.problem === id && lines.some((line, i) => line === v.label && lines[i + 1] === v.caption),
  )?.caption;
}
