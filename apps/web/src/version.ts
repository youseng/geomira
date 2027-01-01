import app from '../package.json' with { type: 'json' };

/** Public release number. The build SHA and the .geo format version have separate lifetimes. */
export const VERSION = app.version;

/** Keep machine-readable SemVer in reports and show a readable beta number in the UI. */
export function versionLabel(version: string): string {
  return version.replace(/-beta\.(\d+)$/u, ' Beta $1');
}

export const VERSION_LABEL = versionLabel(VERSION);
