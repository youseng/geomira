/** GeoGebra's XML names are keys only. Never splice them into executable source. */
export interface GgbCommand {
  readonly name: string;
  readonly inputs: readonly string[];
  readonly outputs: readonly string[];
}

export interface Definition {
  readonly label: string;
  readonly formula: string;
}

export interface XY {
  readonly x: number;
  readonly y: number;
}

export interface Context {
  /** A generated, safe GeoMira identifier. Throws if the input is missing or unsupported. */
  name(label: string): string;
  type(label: string): string;
  attr(label: string, element: string, attr: string): string | undefined;
  point(label: string): XY | undefined;
  value(expr: string): string;
  angle(expr: string): string;
  producer(label: string): GgbCommand | undefined;
  /** Select the root or orientation that reproduces the saved object. */
  choose(label: string, formulas: readonly string[]): string;
  glider(label: string, path: string): string;
}
