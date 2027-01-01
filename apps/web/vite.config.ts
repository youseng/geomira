import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { aboutExamples } from './build/about';
import { guideChapters } from './build/guide';
import { manualSite } from './build/manual';
import { walkthroughs } from './build/walkthroughs';
import { pwaPlugin } from './build/pwa';
import { singleFileHtmlPlugin } from './build/singlefile';
import { VERSION, VERSION_LABEL } from './src/version';

// GitHub Pages serves the site under /<repo>/; deploy.yml sets GEOMIRA_BASE accordingly.
const base = process.env['GEOMIRA_BASE'] ?? '/';

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

/** The build id the app shows (Help, the version banner): GEOMIRA_BUILD, else the commit. */
function buildId(): string {
  const env = process.env['GEOMIRA_BUILD'];
  if (env !== undefined && env !== '') return env;
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  } catch {
    return 'unknown';
  }
}

/**
 * Two builds (Run 12): the site (`vite build` → dist/, with the PWA's service worker) and the
 * single file (`vite build --mode singlefile` → dist-single/index.html, everything inlined, the
 * test worker included, for use from file://).
 */
export default defineConfig(({ mode }) => {
  const single = mode === 'singlefile' || mode === 'claim-engine-singlefile';
  const claims = mode === 'claim-engine' || mode === 'claim-engine-singlefile';
  const build = buildId();
  return {
    base: single ? './' : base,
    define: {
      'import.meta.env.VITE_GEOMIRA_VERSION': JSON.stringify(VERSION),
      'import.meta.env.VITE_GEOMIRA_VERSION_LABEL': JSON.stringify(VERSION_LABEL),
      __GEOMIRA_BUILD__: JSON.stringify(build),
      __GEOMIRA_SINGLE_FILE__: JSON.stringify(single),
      __GEOMIRA_CLAIM_TESTING__: JSON.stringify(claims),
    },
    plugins: single
      ? [
          react(),
          singleFileHtmlPlugin(path('public/favicon.svg')),
          viteSingleFile({ deleteInlinedFiles: false }),
        ]
      : [
          react(),
          guideChapters(path('src/guide')),
          aboutExamples(path('../../examples')),
          manualSite(path('.')),
          walkthroughs(path('src/walkthrough-sources.ts'), path('../../examples/walkthroughs')),
          pwaPlugin({ template: path('src/sw/service-worker.ts'), build }),
        ],
    ...(single
      ? {
          publicDir: false,
          resolve: {
            alias: [{ find: /^\.\/spawn$/u, replacement: path('src/worker/spawn-inline.ts') }],
          },
        }
      : {}),
    build: {
      ...(!single && {
        rollupOptions: {
          input: [
            path('index.html'),
            path('about.html'),
            path('guide.html'),
            path('docs/index.html'),
          ],
        },
      }),
      outDir: claims
        ? single
          ? 'dist-single-claims'
          : 'dist-claims'
        : single
          ? 'dist-single'
          : 'dist',
      license: { fileName: 'third-party-licenses.txt' },
      sourcemap: !single,
    },
  };
});
