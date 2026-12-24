/** The commands section of docs/language.md (ADR-0279). */
import {
  MAX_COMMAND_CALLS,
  MAX_COMMAND_INPUTS,
  MAX_COMMAND_STEPS,
  MAX_COMMANDS,
} from '@geomira/kernel/limits';

const NESTED = 'nested';

/** The figure the section explains; a test builds it. */
export const COMMAND_EXAMPLE: readonly string[] = Object.freeze([
  '# The points X with XA = k·XB',
  'command apollonius(A: point, B: point, k: number = 2) "Points X with XA = k·XB"',
  '  P = divide(A, B, k / (1 + k))  # inside the segment',
  '  Q = divide(A, B, k / (k - 1))  # outside it',
  '  result c = diameter_circle(P, Q) [color=teal]',
  'end',
  'command medial(A, B, C)',
  '  result D = midpoint(B, C)',
  '  result E = midpoint(C, A)',
  '  result F = midpoint(A, B)',
  'end',
  'command nested(A, B, C)',
  '  repeat 3',
  '    D = midpoint(B, C)',
  '    E = midpoint(C, A)',
  '    F = midpoint(A, B)',
  '    result t = polygon(D, E, F)',
  '    A = D',
  '    B = E',
  '    C = F',
  '  end',
  'end',
  'A = (0, 0)',
  'B = (3, 0)',
  'C = (1, 4)',
  'c = apollonius(A, B, 3)',
  'd = apollonius(A, B)',
  'P = apollonius.P(A, B, 3)',
  'D, E, F = medial(A, B, C)',
  'r, s, t = nested(A, B, C)',
]);

export function commandsSection(): string[] {
  return [
    '## Commands',
    '',
    'A command is a construction you name and use like any other tool. The figure below defines three commands and uses them:',
    '',
    '```',
    ...COMMAND_EXAMPLE,
    '```',
    '',
    '- **Inputs.** Write a name and its kind: `A: point`, `l: line` (a line, ray or segment), `w: circle`, `e: conic`, `T: polygon`, `k: number`. A name written like a point needs no kind. A number can have a default (`k: number = 2`), used when a call leaves it out.',
    '- **Steps.** Every step is an ordinary definition over the inputs and the earlier steps, with any tool, selector or number calculation, and any command defined above it. The style of a step is the style of what it gives, unless the object has its own. A comment stays with its line.',
    '- **Results.** Mark each object the command gives with `result`. Without a mark, the last step is the result. `c = apollonius(A, B, 3)` gives the first result, and `D, E, F = medial(A, B, C)` gives every result in order.',
    '- **Helpers.** The other steps stay out of the figure. `P = apollonius.P(A, B, 3)` shows one of them.',
    '- **Otherwise.** `otherwise(x, y)` is x while it exists, and y when it does not. For example, `otherwise(diameter_circle(P, Q), l)` gives the line l when there is no circle. Meeting points of parallel lines count as missing.',
    `- **Repeat.** Write \`repeat 4\`, the steps, then \`end\`. A step may take a name again: \`P = midpoint(P, B)\` reads the P before it and becomes the new P. A \`result\` inside gives one object for each round. \`${NESTED}.F_2(A, B, C)\` is the F of round 2. A repeat cannot hold another repeat.`,
    '- **Undefined.** When a step has no answer, the result is undefined with the reason, e.g. `apollonius: division by zero` for k = 1.',
    '- **Where it is saved.** The definitions a figure uses are part of its text, so a file or a link carries them. Changing a definition changes every use.',
    '- **Checks and exports.** A claim tests the steps a command stands for, and an Asymptote file constructs them.',
    '',
    `A step cannot make something to drag (\`point\`, \`on\`), and a command cannot use itself. One command has at most ${String(MAX_COMMAND_INPUTS)} inputs, ${String(MAX_COMMAND_STEPS)} steps and ${String(MAX_COMMAND_CALLS)} constructions with the commands inside it; a figure has at most ${String(MAX_COMMANDS)} commands.`,
    '',
  ];
}
