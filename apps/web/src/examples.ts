/// <reference types="vite/client" />
/** Built into the web app and the offline file. Browsing never needs a network request. */
import type { Scene } from '@geomira/scene/types';
import { stressText } from './stress';

const files = import.meta.glob<string>('../../../examples/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});
const problems = import.meta.glob<string>('../../../examples/imo/**/*.geo', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export interface Example {
  /** The file name without the extension, or the generated stress figure. */
  readonly id: string;
  readonly text: string;
}

function fileId(path: string) {
  return path.replace(/^.*\/|\.geo$/gu, '');
}

/** The classic examples sorted by name, then the 300-object stress figure. */
export const EXAMPLES: readonly Example[] = [
  ...Object.entries(files)
    .map(([path, text]) => ({ id: fileId(path), text }))
    .sort((a, b) => a.id.localeCompare(b.id)),
  { id: 'stress-300', text: stressText(300) },
];

function problem([path, text]: [string, string]) {
  const id = fileId(path);
  const match = /^imo-(\d{4})-p([1-6])$/u.exec(id);
  if (!match?.[1] || !match[2]) throw new Error('Unexpected IMO example name ' + path);
  const [, year, number] = match;
  const title = 'IMO ' + year + ' P' + number;
  const day = Number(number) <= 3 ? '1' : '2';
  const paper =
    'https://www.imo-official.org/assets/documents/problems/' +
    year +
    '/' +
    year +
    '_eng.pdf#page=' +
    day;
  // Numerical placements carry a reproducible Move command in the construction.
  const moved = /^# Move (\w+) such that /mu.exec(text)?.[1];
  return { id, text, title, paper, moved, setup: path.includes('/setups/'), year, number };
}

/** Recent contests first, in problem order within the year. */
export const IMO_EXAMPLES = Object.entries(problems)
  .map(problem)
  .sort((a, b) => b.year.localeCompare(a.year) || a.number.localeCompare(b.number));

/** A trusted link from the catalogue. Never activate a link from the note itself. */
export function problemForWriteUp(source: string) {
  return IMO_EXAMPLES.find((example) => source.startsWith('## ' + example.title + '\n'));
}

/** Frame the triangle when the example opens or is restored from a file.
 * Keep any student additions in view. Fit still includes the three large circles. */
export function openingScene(title: string | undefined, scene: Scene): Scene {
  if (title !== 'IMO 2023 P6') return scene;
  const circles = ['a', 'b', 'c'];
  const primitives = scene.primitives.filter(
    (p) => p.shape.kind !== 'circle' || !circles.includes(p.name),
  );
  return primitives.length === 0 ? scene : { ...scene, primitives };
}
