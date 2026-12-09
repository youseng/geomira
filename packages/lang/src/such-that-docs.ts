/**
 * The section of docs/language.md on points satisfying a condition (ADR-0087): its grammar
 * (ADR-0087 carries it verbatim) and a table of examples whose "read as" column is produced by
 * parsing each example and printing the result, so the documentation cannot drift from the
 * parser.
 */
import type { Registry } from '@geomira/kernel/registry';
import { parse } from './parse';
import { print } from './print';

export const SUCH_THAT_GRAMMAR = `(* ---- points satisfying a condition (ADR-0087): read; each solution is written as
        one canonical definition ---- *)
statement    += suchThatStmt ;
suchThatStmt  = name , { "," , name } , "on" , carrier , "such" , "that" , condition ,
                { "," , ( selector | phrase ) }
              | name , "such" , "that" , condition ;   (* locus mode: loc_P (and loc_P_2), P on it *)
carrier       = ( "segment" | "ray" | "line" ) , pointName , pointName
              | "circle" , pointName , pointName , pointName
              | pointName , pointName                    (* glued: BC after "on" is segment BC *)
              | expr ;                                   (* a named object, circle(…), arc(…), … *)
condition     = side , "=" , side | claim ;              (* ∠ undirected, ∡ directed (mod 180°) *)
side          = segment | number , [ "·" | "*" ] , segment | segment , "/" , segment
              | segment , ( "·" | "*" | "+" ) , segment | angle | dangle
              | angle , ( "+" | "-" ) , angle | number , [ "·" | "*" ] , angle
              | number | expr ;
phrase        = ( "closer" | "nearer" ) , "to" , expr     (* near(X) *)
              | ( "farther" | "further" ) , "from" , expr (* far_from(X) *)
              | ( "inside" | "outside" ) , expr
              | "on" , "the" , ( "same" | "opposite" ) , "side" , "of" , expr , "as" , expr ;`;

/** Examples on one figure: what is written, and (generated) what it is read as. */
const FIGURE = [
  'A = (0, 3)',
  'B = (-4, 0)',
  'C = (6, 0)',
  'D = (6, 0)',
  'E = (4, 3)',
  'X = (2, 5)',
  'Y = (0, 0)',
  'Z = (3, 1)',
  'ω = circle((0, 0), 5)',
];

const EXAMPLES: readonly string[] = [
  'P on segment BD such that PA = PE',
  'P on BC such that ∠APB = 45°',
  'P on BC such that ∠APB = 45°, closer to B',
  'P on line BC such that ∠APB = ∠XYZ',
  'P on ω such that ∠APB = 60°',
  'P on BC such that PA = 2·PE',
  'P on BC such that ∠APB = ∠EPC',
  'P on line BC such that dist(P, AE) = 1',
  'P on BC such that ∡APB = 60°',
  'P on line BC such that ∠APB = 2∠XYZ',
  'P such that ∠APB = 45°',
];

function readAs(registry: Registry, example: string): string {
  const base = new Set(
    print(parse(['@version 1', ...FIGURE].join('\n'), registry).doc).split('\n'),
  );
  const r = parse(['@version 1', ...FIGURE, example].join('\n'), registry);
  const errors = r.diagnostics.filter((d) => d.severity === 'error');
  if (errors.length > 0) return `error: ${errors.map((d) => d.message).join('; ')}`;
  return print(r.doc)
    .split('\n')
    .filter((l) => l !== '' && !base.has(l))
    .join(' · ');
}

const cell = (s: string): string => s.replace(/\|/gu, '\\|');

export function suchThatSection(registry: Registry): string[] {
  return [
    '## Points satisfying a condition',
    '',
    '`P on <object> such that <condition>` creates every solution on the object (ADR-0087): P when there can be only one, else P_1, P_2, … for every possible solution, including those that do not exist in the figure now (Undefined with the reason, until a drag brings them back). Each solution is an ordinary definition: a condition tool (`equidistant`, `sees`, `in_ratio`, …) whose labels (`orient(±)` the piece of the locus, `along(±)` the place on the object) are read from the figure alone, so a name never jumps to another solution. A condition no condition tool covers is solved numerically by `solve(object, hint, lhs, rhs)`, one per solution found now, each holding the hint the editor moves with its root while dragging. A bare `BC` after `on` is the segment BC; `∠` is undirected, `∡` directed. `P such that <condition>` builds the locus (`loc_P`) and a free P on it. Examples on the figure `' +
      FIGURE.join('; ') +
      '`:',
    '',
    '| written | read as (canonical) |',
    '| --- | --- |',
    ...EXAMPLES.map((e) => `| \`${cell(e)}\` | \`${cell(readAs(registry, e))}\` |`),
    '',
    '```ebnf',
    SUCH_THAT_GRAMMAR,
    '```',
    '',
  ];
}
