import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import pkg from '../package.json' with { type: 'json' };
import * as canonical from '../src/canonical';
import * as lexer from '../src/lexer';
import * as diagnostic from '../src/diagnostic';
import * as docs from '../src/docs';
import * as grammar from '../src/grammar';
import * as migrate from '../src/migrate';
import * as notation from '../src/notation';
import * as portable from '../src/portable';
import * as parse from '../src/parse';
import * as sameConstruction from '../src/same-construction';
import * as parseInto from '../src/parse-into';
import * as moveCondition from '../src/move-condition';
import * as commandExpression from '../src/command-expression';
import * as parseText from '../src/parse-text';
import * as print from '../src/print';
import * as printClaim from '../src/print-claim';
import * as printExprMod from '../src/print-expr';

/** The public modules of @geomira/lang (ADR-0002, ADR-0009) and the runtime names each exports. */
import * as printShortMod from '../src/print-short';
import * as statementsMod from '../src/statements';

const SURFACE: Record<string, { module: object; names: string[] }> = {
  './lexer': { module: lexer, names: ['lexLine'] },
  './portable': { module: portable, names: ['parsePortable', 'printPortable'] },
  './parse': { module: parse, names: ['parse'] },
  './print': { module: print, names: ['print'] },
  './print-short': { module: printShortMod, names: ['printShort'] },
  './statements': { module: statementsMod, names: ['splitStatements'] },
  './parse-into': { module: parseInto, names: ['parseInto'] },
  './move-condition': { module: moveCondition, names: ['compileMoveCondition'] },
  './command-expression': { module: commandExpression, names: ['commandExpression'] },
  './diagnostic': {
    module: diagnostic,
    names: ['error', 'formatDiagnostic', 'hasErrors', 'join', 'warning'],
  },
  './migrate': { module: migrate, names: ['MIGRATIONS', 'migrateText', 'readVersion'] },
  './canonical': {
    module: canonical,
    names: ['canonicalDocument', 'sameUpToIds', 'sortImageRuns', 'stable'],
  },
  './notation': {
    module: notation,
    names: ['ASSUMPTION_NOTATION', 'CLAIM_NOTATION', 'NOTATION_FIGURE'],
  },
  './grammar': { module: grammar, names: ['GRAMMAR'] },
  './docs': { module: docs, names: ['renderLanguageDocs'] },
  './same-construction': {
    module: sameConstruction,
    names: ['alreadyMessage', 'sameConstructionMessage'],
  },
  './print-expr': { module: printExprMod, names: ['litText', 'printExpr'] },
  './print-claim': { module: printClaim, names: ['printClaim'] },
  './parse-text': { module: parseText, names: ['parseText', 'rebase'] },
};

// ADR-0318 adds the layout validator to the two existing portable operations.
SURFACE['./portable']?.names.push('validateHandout');

describe('@geomira/lang subpath surface', () => {
  it('package.json exports exactly the root and these subpaths', () => {
    expect(Object.keys(pkg.exports).sort()).toEqual(['.', ...Object.keys(SURFACE)].sort());
  });

  it('each export target exists', () => {
    for (const target of Object.values(pkg.exports)) {
      expect(existsSync(fileURLToPath(new URL(`../${target}`, import.meta.url))), target).toBe(
        true,
      );
    }
  });

  for (const [path, { module, names }] of Object.entries(SURFACE)) {
    it(`${path} exports exactly its documented names`, () => {
      expect(Object.keys(module).sort()).toEqual([...names].sort());
    });
  }

  it('exported tables are frozen', () => {
    expect(Object.isFrozen(migrate.MIGRATIONS)).toBe(true);
    expect(Object.isFrozen(notation.CLAIM_NOTATION)).toBe(true);
    expect(Object.isFrozen(notation.ASSUMPTION_NOTATION)).toBe(true);
  });
});
