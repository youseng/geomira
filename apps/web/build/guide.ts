import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/** Emit one document for chapter links, the browser's Find, print and offline reading.
 * Insert the chapters before Vite resolves asset paths and turns examples into editor links. */
export function guideChapters(directory: string): Plugin {
  const files = ['inversion', 'construction', 'practice'].map((part) =>
    join(directory, part + '.html'),
  );
  return {
    name: 'geomira-guide',
    transformIndexHtml: {
      order: 'pre',
      handler(html, { path, server }) {
        if (!path.endsWith('/guide.html')) return;
        server?.watcher.add(files);
        const chapters = files.map((file) => readFileSync(file, 'utf8')).join('\n');
        return html.replace('<!-- guide chapters -->', () => chapters);
      },
    },
  };
}
