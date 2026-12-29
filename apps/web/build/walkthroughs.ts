/** ADR-0329. One versioned data file for the site. Keep the trusted placement
 * sources available before anyone opens the chooser, even after a cold launch. */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { normalizePath, type Plugin } from 'vite';

export function splitWalkthroughs(files: Record<string, string>) {
  const eager: Record<string, string> = {};
  const ids: string[] = [];
  const texts: string[] = [];
  for (const [id, text] of Object.entries(files).sort(([a], [b]) => a.localeCompare(b))) {
    if (/^# Move \S+ such that /mu.test(text)) eager[id] = text;
    else {
      ids.push(id);
      texts.push(text);
    }
  }
  const json = JSON.stringify(texts);
  const integrity = 'sha256-' + createHash('sha256').update(json).digest('base64');
  return { eager, ids, json, integrity };
}

/** Replace the ordinary eager glob only in the hosted production builds. */
export function walkthroughs(modulePath: string, directory: string): Plugin {
  return {
    name: 'geomira-walkthroughs',
    apply: 'build',
    enforce: 'pre',
    load(id) {
      if (id !== normalizePath(modulePath)) return;
      this.addWatchFile(directory);
      const files: Record<string, string> = {};
      for (const file of readdirSync(directory)) {
        if (!file.endsWith('.geo')) continue;
        const path = join(directory, file);
        this.addWatchFile(path);
        files[file.slice(0, -4)] = readFileSync(path, 'utf8');
      }
      const { eager, ids, json, integrity } = splitWalkthroughs(files);
      const ref = this.emitFile({ type: 'asset', name: 'walkthroughs.json', source: json });
      return [
        'export const eager = ' + JSON.stringify(eager) + ';',
        'export const deferred = { ids: ' + JSON.stringify(ids) + ',',
        'integrity: ' + JSON.stringify(integrity) + ',',
        'url: import.meta.ROLLUP_FILE_URL_' + ref + ' };',
      ].join('\n');
    },
  };
}
