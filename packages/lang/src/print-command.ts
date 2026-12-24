/** The text of a command (ADR-0279): its head, its steps and `end`, one line each. */
import type { CommandDef, CommandInput, StepComment, Style } from '@geomira/kernel/document';
import { commandRows } from '@geomira/kernel/command-loop';
import { quote } from './lex-literals';
import { litText, printExpr, type CallHook, type Names } from './print-expr';

function inputText(i: CommandInput): string {
  return `${i.name}: ${i.kind}${i.value === undefined ? '' : ` = ${litText(i.value)}`}`;
}

/** One line with the comments that belong to it: those above it stand `inside` the block it is in. */
function withComment(
  text: string,
  indent: string,
  c: StepComment | undefined,
  inside = indent,
): string[] {
  const lines = (c?.lines ?? []).flatMap((l) =>
    l.split('\n').map((x) => `${inside}#${x.replace(/\r+$/u, '')}`),
  );
  const inline = c?.inline?.replace(/\n/gu, ' ').replace(/\r+$/u, '');
  return [...lines, `${indent}${text}${inline === undefined ? '' : `  #${inline}`}`];
}

/** The lines of a definition; the head's own comments are the document's (print-document.ts). */
export function commandLines(
  def: CommandDef,
  style: (s: Style) => readonly string[],
  hook: ((names: Names) => CallHook) | undefined,
): string[] {
  const about = def.about === undefined ? '' : ` ${quote(def.about)}`;
  const out = [`command ${def.name}(${def.inputs.map(inputText).join(', ')})${about}`];
  const rows = commandRows(def);
  for (const [i, { step, name, names, loop }] of rows.entries()) {
    if (loop !== undefined && rows[i - 1]?.loop !== loop)
      out.push(...withComment(`repeat ${String(loop.times)}`, '  ', loop.comment));
    const items = style(step.style);
    const attrs = items.length === 0 ? '' : ` [${items.join(', ')}]`;
    const text = `${name} = ${printExpr(step.def, names, hook?.(names))}${attrs}`;
    const indent = loop === undefined ? '  ' : '    ';
    out.push(...withComment(`${step.result ? 'result ' : ''}${text}`, indent, step.comment));
    if (loop !== undefined && rows[i + 1]?.loop !== loop)
      out.push(...withComment('end', '  ', loop.end, '    '));
  }
  return [...out, ...withComment('end', '', def.end, '  ')];
}
