import pkg from '../package.json' with { type: 'json' };

/** Version of @geomira/discovery (ADR-0035). The API lives in subpath modules (ADR-0002). */
export const VERSION = pkg.version;
