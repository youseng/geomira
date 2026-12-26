import { readFileSync } from 'node:fs';
import type { Plugin } from 'vite';
import { register } from 'tsx/esm/api';

/** Keep the example links usable without loading the editor or parser on the public pages. */
export function aboutExamples(directory: string): Plugin {
  return {
    name: 'geomira-about-examples',
    async transformIndexHtml(html, context) {
      if (!context.path.endsWith('/about.html') && !context.path.endsWith('/guide.html')) return;
      // The workspace packages ship TS sources. Load them only for the two pages with worked examples.
      const unregister = register();
      try {
        const { createRegistry } = await import('@geomira/kernel/registry');
        const { parse } = await import('@geomira/lang/parse');
        const { encodeShareChecked } = await import('@geomira/editor/share');
        const registry = createRegistry();
        return html.replace(/href="\.\/#example-((?:guide\/)?[a-z-]+)"/gu, (_, id: string) => {
          const source = readFileSync(directory + '/' + id + '.geo', 'utf8');
          const { doc, diagnostics } = parse(source, registry);
          if (diagnostics.some((d) => d.severity === 'error'))
            throw new Error('Invalid example: ' + id);
          const result = encodeShareChecked(doc);
          if (!result.ok) throw new Error(result.reason);
          return 'href="./' + result.fragment + '"';
        });
      } finally {
        await unregister();
      }
    },
  };
}
