import pkg from '../package.json' with { type: 'json' };

/**
 * Version of @geomira/num. The root entry exports only VERSION; the API lives in the
 * subpath modules listed in package.json `exports` (ADR-0002), e.g. `@geomira/num/field`.
 */
export const VERSION = pkg.version;
