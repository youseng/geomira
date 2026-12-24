/** The text of a command (ADR-0279): its head, its steps and `end`, one line each. */
import type { CommandDef, CommandInput, StepComment, Style } from '@geomira/kernel/document';
import { quote } from './lex-literals';
import { litText, printExpr, type CallHook, type Names } from './print-expr';

function inputText(i: CommandInput): string {
  return `${i.name}: ${i.kind}${i.value === undefined ? '' : ` = ${litText(i.value)}`}`;
}

/** One line with the comments that belong to it, indented as it is. */
function withComment(text: string, indent: string, c: StepComment | undefined): string[] {
  const lines = (c?.lines ?? []).flatMap((l) =>
    l.split('\n').map((x) => `  #${x.replace(/\r+$/u, '')}`),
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
  const names: Names = (id) => [...def.inputs, ...def.steps][id - 1]?.name;
  const about = def.about === undefined ? '' : ` ${quote(def.about)}`;
  const steps = def.steps.flatMap((s) => {
    const items = style(s.style);
    const attrs = items.length === 0 ? '' : ` [${items.join(', ')}]`;
    const text = `${s.name} = ${printExpr(s.def, names, hook?.(names))}${attrs}`;
    return withComment(`${s.result ? 'result ' : ''}${text}`, '  ', s.comment);
  });
  return [
    `command ${def.name}(${def.inputs.map(inputText).join(', ')})${about}`,
    ...steps,
    ...withComment('end', '', def.end),
  ];
}
