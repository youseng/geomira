/** Shared marks on a 24 × 24 grid. The source geometry inherits the text colour.
 * Accent strokes and larger dots identify results in every presentation of a tool. */
export function dot(cx: number, cy: number, r = 1.8) {
  return <circle cx={cx} cy={cy} r={r} fill="currentColor" stroke="none" />;
}

export function resultDot(cx: number, cy: number, r = 2.4) {
  return <circle cx={cx} cy={cy} r={r} className="icon-accent" stroke="none" />;
}

export function resultPath(d: string) {
  return <path d={d} className="icon-accent-line" />;
}

export function guide(d: string) {
  return <path d={d} strokeDasharray="1.8 2" strokeWidth="1.15" />;
}
