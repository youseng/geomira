/** Build independent HTML pages from one Vite entry so that every URL works without JS.
 * Write them before the PWA plugin enumerates the finished tree for the offline cache. */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { register } from 'tsx/esm/api';
import type { Plugin } from 'vite';

function compiler(value: unknown): value is typeof import('./manual/compile') {
  return (
    typeof value === 'object' &&
    value !== null &&
    'loadManual' in value &&
    typeof value.loadManual === 'function' &&
    'renderPage' in value &&
    typeof value.renderPage === 'function'
  );
}

async function contents(root: string, shell: string) {
  const unregister = register();
  try {
    const script = pathToFileURL(join(root, 'build/manual/compile.ts')).href;
    const api: unknown = await import(script);
    if (!compiler(api)) throw new Error('Missing documentation compiler');
    const { loadManual, renderPage } = api;
    const book = loadManual(root);
    const files = new Map<string, string>();
    for (const p of book.pages) {
      const title = p.heading.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
      const page = shell
        .replace(
          'DOCUMENT_TITLE',
          () => title + (p.slug === 'index' ? '' : ' · Geomira documentation'),
        )
        .replace('<!-- manual -->', () => renderPage(p, book));
      files.set(p.slug + '.html', page);
    }
    files.set('search.json', JSON.stringify(book.search));
    return files;
  } finally {
    await unregister();
  }
}

export function manualSite(root: string): Plugin {
  return {
    name: 'geomira-manual',
    async writeBundle(options) {
      if (!options.dir) throw new Error('Missing documentation build directory');
      const dir = join(options.dir, 'docs');
      const files = await contents(root, readFileSync(join(dir, 'index.html'), 'utf8'));
      for (const [name, body] of files) writeFileSync(join(dir, name), body);
    },
    configureServer(server) {
      const dir = server.config.base + 'docs/';
      let cache: Promise<Map<string, string>> | undefined;
      const template = join(root, 'docs/index.html');
      const generate = async () => {
        const shell = await server.transformIndexHtml(
          '/docs/index.html',
          readFileSync(template, 'utf8'),
        );
        return contents(root, shell);
      };
      server.watcher.add([
        join(root, '../../docs'),
        join(root, '../../examples/manual'),
        join(root, '../../examples/guide'),
      ]);
      server.watcher.on('change', () => {
        cache = undefined;
      });
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0];
        if (!path?.startsWith(dir)) {
          next();
          return;
        }
        const name = path.slice(dir.length) || 'index.html';
        if (!/^(?:[a-z-]+\.html|search\.json)$/u.test(name)) {
          next();
          return;
        }
        cache ??= generate();
        void cache
          .then((files) => {
            const body = files.get(name);
            if (!body) {
              next();
              return;
            }
            res.setHeader(
              'Content-Type',
              name === 'search.json'
                ? 'application/json; charset=utf-8'
                : 'text/html; charset=utf-8',
            );
            res.end(body);
          })
          .catch(next);
      });
    },
  };
}
