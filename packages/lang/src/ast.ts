/**
 * The syntax tree of one line (parse-*.ts). Names are still names here; the builder
 * (build*.ts) resolves them to object ids and turns expressions into kernel Exprs.
 */
import type { ConditionKind } from '@geomira/kernel/condition';
import type { InputKind } from '@geomira/kernel/document';
import type { InkStroke } from '@geomira/kernel/ink';
import type { Selector } from '@geomira/kernel/expr';
import type { Span } from './diagnostic';

export type ExprNode =
  /** An exact number as written, sign included (`-3/4`, `60°`). */
  | { readonly kind: 'num'; readonly text: string; readonly span: Span }
  | { readonly kind: 'name'; readonly name: string; readonly span: Span }
  /** A string literal, unescaped (ADR-0011: text's string). */
  | { readonly kind: 'str'; readonly value: string; readonly span: Span }
  | {
      readonly kind: 'call';
      readonly tool: string;
      readonly args: readonly ExprNode[];
      readonly selectors: readonly SelectorNode[];
      readonly span: Span;
      /**
       * Written as glued point names (ADR-0025): `AB` is line(A, B), `ABC` circle(A, B, C),
       * `ABCD…` polygon(A, B, C, D, …); as an argument the names are spread when the call
       * takes the points and not the line, circle or polygon (`midpoint(AB)`).
       */
      readonly glued?: boolean;
    }
  /** `(x, y)`: point(x, y). */
  | { readonly kind: 'pair'; readonly x: ExprNode; readonly y: ExprNode; readonly span: Span }
  | {
      readonly kind: 'binary';
      readonly op: 'add' | 'sub' | 'mul' | 'div';
      readonly left: ExprNode;
      readonly right: ExprNode;
      readonly span: Span;
    }
  | { readonly kind: 'neg'; readonly operand: ExprNode; readonly span: Span };

export type SelectorKind = Selector['kind'];

export type SelectorNode =
  | {
      readonly kind: Exclude<SelectorKind, 'along' | 'orient' | 'on_arc'>;
      readonly args: readonly ExprNode[];
      readonly span: Span;
    }
  | {
      readonly kind: 'on_arc';
      readonly args: readonly ExprNode[];
      readonly not: boolean;
      readonly span: Span;
    }
  | { readonly kind: 'along' | 'orient'; readonly sign: 1 | -1; readonly span: Span };

/** A claim or an assumption after notation: a kind and its arguments. */
export interface Condition {
  readonly kind: string;
  readonly args: readonly ExprNode[];
  readonly span: Span;
  /** Written as the relation `x = y` (equal), not as a kind call. */
  readonly relation?: boolean;
}

export interface AttrValue {
  readonly text: string;
  readonly kind: 'number' | 'word' | 'string' | 'stars';
  /** A `-` before a word (`layers=inv,-main` in views). */
  readonly minus: boolean;
  readonly span: Span;
}

/** `key`, `key=value` or `key=v1,v2,…` (a list takes the rest of its bracket group). */
export interface Attr {
  readonly key: string;
  readonly values: readonly AttrValue[] | null;
  readonly span: Span;
}

export interface NameRef {
  readonly name: string;
  readonly span: Span;
}

export interface PointCondition {
  kind: 'conditionPoint';
  target: NameRef;
  condition: ConditionKind;
  a: ExprNode;
  b: ExprNode;
  k: ExprNode;
  third?: ExprNode;
  host?: ExprNode;
  hostKind?: string;
  mode: string;
  anchor?: ExprNode;
  filter?: readonly [ExprNode, ExprNode];
  show: boolean;
}

/** An input of a command: its name, kind and, for a number, the default as written (ADR-0279). */
export interface InputNode extends NameRef {
  readonly type: InputKind;
  readonly value?: NameRef;
}

/** The statements a step of a command can be. */
export type StepStatement = Extract<Statement, { kind: 'def' | 'branches' }>;

export type Statement =
  /** `command name(A: point, …) "about"` … `end` (ADR-0279). */
  | {
      readonly kind: 'command';
      readonly target: NameRef;
      readonly inputs: readonly InputNode[];
      readonly about?: string;
      readonly span: Span;
    }
  | { readonly kind: 'result'; readonly step: StepStatement; readonly span: Span }
  /** `repeat 5` … `end` between the steps of a command (ADR-0281). */
  | { readonly kind: 'repeat'; readonly times: number; readonly span: Span }
  | { readonly kind: 'end'; readonly span: Span }
  | PointCondition
  | {
      readonly kind: 'def';
      readonly target: NameRef;
      readonly expr: ExprNode;
      readonly attrs: readonly Attr[];
    }
  /** `point A`, `points A B C` (ADR-0025): free points at places drawn from the line. */
  | {
      readonly kind: 'points';
      readonly points: readonly NameRef[];
      readonly attrs: readonly Attr[];
      readonly span: Span;
    }
  /** `X, Y = intersect(a, b)` (ADR-0025): both branches of a two-candidate call. */
  | {
      readonly kind: 'branches';
      readonly targets: readonly NameRef[];
      readonly expr: ExprNode;
      readonly attrs: readonly Attr[];
      readonly span: Span;
    }
  | { readonly kind: 'claim'; readonly claim: Condition; readonly attrs: readonly Attr[] }
  | { readonly kind: 'assume'; readonly condition: Condition }
  | {
      readonly kind: 'triangle';
      readonly points: readonly NameRef[];
      readonly attrs: readonly Attr[];
      readonly span: Span;
    }
  | { readonly kind: 'style'; readonly target: NameRef; readonly attrs: readonly Attr[] }
  | { readonly kind: 'label'; readonly target: NameRef; readonly text: string }
  | { readonly kind: 'version'; readonly version: number; readonly span: Span }
  | { readonly kind: 'title' | 'author'; readonly text: string; readonly span: Span }
  | {
      readonly kind: 'layer';
      readonly target: NameRef;
      readonly image?: { readonly transform: NameRef; readonly source: NameRef };
      readonly attrs: readonly Attr[];
    }
  | { readonly kind: 'view'; readonly target: NameRef; readonly attrs: readonly Attr[] }
  | { readonly kind: 'stroke'; readonly stroke: InkStroke; readonly span: Span }
  | { readonly kind: 'viewport'; readonly values: readonly number[]; readonly span: Span };

/** A parsed line: its statement (if it has one and it parsed), comment and position. */
export interface Line {
  readonly line: number;
  readonly statement?: Statement;
  /** The statement had a syntax error (it is not applied). */
  readonly failed: boolean;
  /** The name on a `command` line with an error: its steps are not lines of the figure. */
  readonly brokenCommand?: string;
  /** A `repeat` line with an error: its `end` is not the command's. */
  readonly brokenRepeat?: true;
  readonly comment?: string;
}
