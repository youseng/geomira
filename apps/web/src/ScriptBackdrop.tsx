import { memo, type CSSProperties } from 'react';
import type { Diagnostic } from '@geomira/lang/diagnostic';
import { highlightSource } from './script-source';

const SourceLines = memo(function SourceLines({ text }: { text: string }) {
  return highlightSource(text).map((parts, i) => (
    <div className="script-line" key={i}>
      <span className="script-number">{i + 1}</span>
      <div className="script-line-body">
        <div className="script-code">
          {parts.map((part, j) => (
            <span key={j} className={`syntax-${part.kind}`}>
              {part.text}
            </span>
          ))}
        </div>
      </div>
    </div>
  ));
});

export function SourceBackdrop({
  text,
  scroll,
}: {
  text: string;
  scroll: { top: number; left: number };
}) {
  const style: CSSProperties & Record<string, string> = {
    transform: `translateY(${String(-scroll.top)}px)`,
    '--script-scroll-x': `${String(-scroll.left)}px`,
  };
  return (
    <div className="script-overlay" aria-hidden="true">
      <div className="script-highlight" style={style}>
        <SourceLines text={text} />
      </div>
    </div>
  );
}

/** Locate the character in the rendered row, including soft breaks inside a single token. */
export function revealDiagnostic(field: HTMLTextAreaElement, d: Diagnostic): void {
  const rows = field.parentElement?.querySelector('.script-highlight');
  const code = rows?.children[d.line - 1]?.querySelector('.script-code');
  if (!rows || !code) return;
  const box = code.getBoundingClientRect();
  let target = box;
  let column = d.column - 1;
  for (const token of code.children) {
    const node = token.firstChild;
    if (!(node instanceof Text)) continue;
    if (column < node.length || token === code.lastElementChild) {
      const range = document.createRange();
      range.setStart(node, Math.min(column, node.length));
      range.setEnd(node, Math.min(column + 1, node.length));
      target = range.getClientRects()[0] ?? box;
      break;
    }
    column -= node.length;
  }
  field.scrollTop = target.top - rows.getBoundingClientRect().top - field.clientHeight / 2;
  if (field.wrap === 'off') field.scrollLeft = target.left - box.left - field.clientWidth / 2;
}
