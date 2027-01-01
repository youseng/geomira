import pkg from '../package.json' with { type: 'json' };

/** Version of @geomira/export. Run 0 exports nothing else (no stubs of future APIs). */
export const VERSION = pkg.version;
