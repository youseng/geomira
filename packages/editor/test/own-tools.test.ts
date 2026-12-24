/** The user's own tools (ADR-0280): using one, the library, the form and its sample picture. */
import { describe, expect, it } from 'vitest';
import { formatExpr } from '@geomira/kernel/selector';
import type { CommandDef } from '@geomira/kernel/document';
import { print } from '@geomira/lang/print';
import { runCommand, completions } from '../src/command';
import { applyEdit } from '../src/edit';
import { toolInput } from '../src/machine';
import { activeTool, ownNumbers } from '../src/own-tool';
import { toolPreview } from '../src/preview';
import { toolPrompt } from '../src/prompt';
import { chooseTool } from '../src/selection-tool';
import type { EditorState } from '../src/state';
import { toolForm } from '../src/tool-form';
import {
  ownedTools,
  printLibrary,
  readLibrary,
  removeTool,
  saveTool,
  updateFigure,
  type Library,
} from '../src/tool-library';
import {
  draftFromText,
  draftOf,
  draftText,
  newStep,
  newToolName,
  readDraft,
  stepTools,
  type ToolDraft,
} from '../src/tool-maker';
import { toolSample } from '../src/tool-sample';
import { toolUI } from '../src/tools';
import { editorOf, env, ok } from './helpers/editor';

const TEXT = `command apollonius(A: point, B: point, k: number = 2) "Points X with XA = k·XB"
  P = divide(A, B, k / (1 + k))
  Q = divide(A, B, k / (k - 1))
  # the circle on PQ
  result c = diameter_circle(P, Q) [color=red]
end
command medial(A: point, B: point, C: point)
  result D = midpoint(B, C)
  result E = midpoint(C, A)
  result F = midpoint(A, B)
end
command twice(A: point, B: point)
  result c = apollonius(A, B)
  result d = apollonius(B, A)
end
command chord(d: circle, l: line, r: number)
  result X = radical_center(d, circle(center(d), r), l)
end
`;
const LIBRARY = readLibrary(TEXT.replace(/command chord[^]*$/u, ''), env.registry).library;
const POINTS = 'A = (0, 0)\nB = (3, 0)\nC = (1, 4)\n';

const def = (name: string, from: Library = LIBRARY): CommandDef => {
  const c = from.find((x) => x.name === name);
  if (c === undefined) throw new Error(`no ${name}`);
  return c;
};
const choose = (s: EditorState, name: string, library = LIBRARY): EditorState =>
  ok(
    chooseTool(s, 'own', env, undefined, { name, commands: owned(s, name, library), numbers: {} }),
  );
const owned = (s: EditorState, name: string, library: Library) =>
  ownedTools(s.doc, library).find((t) => t.def.name === name)?.commands ?? [];
const pick = (s: EditorState, name: string): EditorState =>
  ok(toolInput(s, { kind: 'object', id: idOf(s, name) }, env));
const idOf = (s: EditorState, name: string): number =>
  s.doc.objects.find((o) => o.name === name)?.id ?? -1;
const written = (s: EditorState, name: string): string => {
  const o = s.doc.objects.find((x) => x.name === name);
  if (o === undefined) return '';
  return formatExpr(o.def, (id) => s.doc.objects.find((x) => x.id === id)?.name);
};

describe('using an own tool', () => {
  it('asks for its inputs, then joins the figure with its first use, in one undo', () => {
    let s = choose(editorOf(POINTS), 'apollonius');
    expect(toolPrompt(s)).toBe('apollonius: point A');
    expect(ownNumbers(s)).toEqual([{ name: 'k', text: '2' }]);
    s = pick(pick(s, 'A'), 'B');
    expect(written(s, 'c')).toBe('apollonius(A, B)');
    expect(s.doc.commands?.map((c) => c.name)).toEqual(['apollonius']);
    expect(s.tool).toBe('own');
    const back = ok(applyEdit(s, { kind: 'undo' }, env));
    expect(back.doc.commands).toBeUndefined();
    expect(back.doc.objects).toHaveLength(3);
  });

  it('takes a typed number, or a number of the figure by its name', () => {
    const s = choose(editorOf(`${POINTS}r = 3\n`), 'apollonius');
    const type = (value: string) => ok(applyEdit(s, { kind: 'toolValue', name: 'k', value }, env));
    expect(written(pick(pick(type('1/3'), 'A'), 'B'), 'c')).toBe('apollonius(A, B, 1/3)');
    expect(written(pick(pick(type('r'), 'A'), 'B'), 'c')).toBe('apollonius(A, B, r)');
    const wrong = toolInput(pick(type('x'), 'A'), { kind: 'object', id: idOf(s, 'B') }, env);
    expect(wrong).toMatchObject({
      ok: false,
      reason: expect.stringContaining('k: type') as string,
    });
    expect(applyEdit(s, { kind: 'toolValue', name: 'z', value: '1' }, env).ok).toBe(false);
  });

  it('makes every result, named as the tool names them when that is free', () => {
    const s = pick(pick(pick(choose(editorOf(`${POINTS}D = (9, 9)\n`), 'medial'), 'A'), 'B'), 'C');
    expect(s.doc.objects.slice(4).map((o) => [o.name, written(s, o.name)])).toEqual([
      ['G', 'medial(A, B, C)'],
      ['E', 'medial.E(A, B, C)'],
      ['F', 'medial.F(A, B, C)'],
    ]);
    expect(ok(applyEdit(s, { kind: 'undo' }, env)).doc.objects).toHaveLength(4);
  });

  it('brings the tools it is built from', () => {
    const s = pick(pick(choose(editorOf(POINTS), 'twice'), 'A'), 'B');
    expect(s.doc.commands?.map((c) => c.name)).toEqual(['apollonius', 'twice']);
  });

  it('uses the selection as its picks, and previews before the last one', () => {
    const base = editorOf(POINTS);
    const two = ok(
      applyEdit(
        base,
        { kind: 'select', ids: [idOf(base, 'A'), idOf(base, 'B')], mode: 'replace' },
        env,
      ),
    );
    expect(written(choose(two, 'apollonius'), 'c')).toBe('apollonius(A, B)');
    const s = pick(choose(base, 'apollonius'), 'A');
    const scene = toolPreview(s, { hits: [], virtual: { kind: 'none' } }, { x: 6, y: 0 }, env);
    expect(scene?.primitives.map((p) => p.shape.kind)).toEqual(['circle']);
  });

  it('lets the version of the figure win, and refuses a mix of two', () => {
    const other = `command apollonius(A: point, B: point)\n  result M = midpoint(A, B)\nend\n`;
    const s = editorOf(`${other}${POINTS}`);
    expect(ownedTools(s.doc, LIBRARY)[0]).toMatchObject({
      inFigure: true,
      saved: true,
      differs: true,
    });
    expect(written(pick(pick(choose(s, 'apollonius'), 'A'), 'B'), 'M')).toBe('apollonius(A, B)');
    const mixed = toolInput(
      pick(choose(s, 'twice'), 'A'),
      { kind: 'object', id: idOf(s, 'B') },
      env,
    );
    expect(mixed).toMatchObject({
      ok: false,
      reason: 'this figure has another tool called apollonius: rename one of them first',
    });
  });

  it('is a tool like the others: name, help, text form', () => {
    const tool = activeTool(choose(editorOf(POINTS), 'medial'));
    expect(tool).toMatchObject({ label: 'medial', help: 'Makes D, E and F from A, B and C.' });
    expect(tool === undefined ? '' : toolForm(tool)).toBe('medial(A, B, C)');
    expect(applyEdit(editorOf(POINTS), { kind: 'tool', tool: 'own' }, env).ok).toBe(false);
  });
});

describe('the command bar', () => {
  const own = { ...env, library: LIBRARY };
  it('takes up an own tool with the line that calls it, in one undo', () => {
    const r = runCommand(editorOf(POINTS), 'x = twice(A, B)', own);
    if (r.kind === 'error') throw new Error(r.reason);
    const s = r.result.state;
    expect(s.doc.commands?.map((c) => c.name)).toEqual(['apollonius', 'twice']);
    expect(ok(applyEdit(s, { kind: 'undo' }, env)).doc.commands).toBeUndefined();
  });
  it('names a result by itself, and offers the tool', () => {
    const r = runCommand(editorOf(POINTS), 'apollonius(A, B, 3)', own);
    expect(r.kind).toBe('edit');
    expect(completions(editorOf(POINTS), 'x = apo', 7, own)[0]?.label).toBe('apollonius');
  });
  it('leaves a figure alone when the line is wrong', () => {
    const r = runCommand(editorOf(POINTS), 'x = apollonius(A)', own);
    expect(r.kind).toBe('error');
  });
});

describe('the library', () => {
  it('is text that reads back', () => {
    expect(LIBRARY.map((c) => c.name)).toEqual(['apollonius', 'medial', 'twice']);
    const again = readLibrary(printLibrary(LIBRARY), env.registry);
    expect(again).toEqual({ library: LIBRARY, problems: 0 });
    expect(printLibrary([])).toBe('');
    expect(readLibrary(TEXT, env.registry).problems).toBeGreaterThan(0);
  });
  it('saves, renames with what uses it, and does not delete under another tool', () => {
    const renamed = saveTool(
      LIBRARY,
      [],
      { ...def('apollonius'), name: 'ratio_circle' },
      env.registry,
      'apollonius',
    );
    if (!renamed.ok) throw new Error(renamed.reason);
    expect(printLibrary(renamed.library)).toContain('result c = ratio_circle(A, B)');
    expect(removeTool(LIBRARY, 'apollonius')).toMatchObject({ ok: false });
    expect(removeTool(LIBRARY, 'medial')).toMatchObject({ ok: true });
    expect(saveTool(LIBRARY, [], def('medial'), env.registry)).toMatchObject({ ok: false });
  });
  it('takes a tool of a figure with the ones it needs', () => {
    const kept = saveTool([], LIBRARY, def('twice'), env.registry);
    expect(kept.ok ? kept.library.map((c) => c.name) : kept.reason).toEqual([
      'apollonius',
      'twice',
    ]);
  });
  it('changes every use in the figure in one edit', () => {
    const s = pick(pick(choose(editorOf(POINTS), 'apollonius'), 'A'), 'B');
    const r = updateFigure(s, { ...def('apollonius'), name: 'ratio_circle' }, 'apollonius', env);
    expect(r?.ok === true ? written(r.state, 'c') : r?.reason).toBe('ratio_circle(A, B)');
    expect(updateFigure(s, def('apollonius'), undefined, env)).toBeUndefined();
    expect(updateFigure(editorOf(POINTS), def('apollonius'), undefined, env)).toBeUndefined();
  });
});

describe('the form', () => {
  it('is the text in fields, comments and styles included', () => {
    for (const c of LIBRARY) {
      const r = readDraft(draftOf(c), LIBRARY, env.registry, c.name);
      expect(readDraft(draftOf(c), LIBRARY, env.registry).problems[0]?.message).toContain(
        'already',
      );
      expect(r).toEqual({ def: c, problems: [] });
    }
    expect(draftOf(def('apollonius')).steps[2]).toMatchObject({ style: 'color=red', result: true });
    expect(draftText(draftOf(def('medial')))).toBe(
      printLibrary([def('medial')])
        .split('\n')
        .slice(1)
        .join('\n'),
    );
  });
  it('says what is wrong on the step it is in', () => {
    const d = draftOf(def('medial'));
    const [first, ...rest] = d.steps;
    if (first === undefined) throw new Error('no step');
    const bad: ToolDraft = {
      ...d,
      steps: [first, { ...first, name: 'G', text: 'midpont(B, C)' }, ...rest],
    };
    expect(readDraft(bad, [], env.registry).problems).toMatchObject([{ step: 1 }]);
    expect(readDraft({ ...d, name: 'line' }, [], env.registry).problems[0]?.step).toBeUndefined();
    expect(readDraft({ ...d, name: '' }, [], env.registry).problems[0]?.message).toContain(
      'no name',
    );
    expect(readDraft({ ...d, steps: [] }, [], env.registry).def).toBeUndefined();
  });
  it('does not let a tool be built from itself through another', () => {
    const d = draftOf(def('apollonius'));
    const steps = [...d.steps, { name: 'z', text: 'twice(A, B)', result: false, style: '' }];
    const r = readDraft({ ...d, steps }, LIBRARY, env.registry, 'apollonius');
    expect(r.problems[0]?.message).toBe('twice is built from this tool');
  });
  it('starts a step with a construction on what the form has', () => {
    const d: ToolDraft = {
      ...{ name: 'x', about: '', steps: [] },
      inputs: ['A', 'B', 'C'].map((name) => ({ name, kind: 'point' as const, value: '' })),
    };
    const tool = (id: 'midpoint' | 'circumcircle' | 'intersection') => {
      const t = toolUI(id);
      if (t === undefined) throw new Error(id);
      return t;
    };
    const step = newStep(d, tool('circumcircle'), [], env.registry);
    expect(step).toEqual({ name: 'c', text: 'circumcircle(A, B, C)', result: true, style: '' });
    if (step === undefined) throw new Error('no step');
    const next = newStep({ ...d, steps: [step] }, tool('intersection'), [], env.registry);
    expect(next).toMatchObject({ name: 'D', text: 'intersect(c, ?)', result: false });
    expect(
      newStep({ ...d, inputs: d.inputs.slice(1) }, tool('midpoint'), [], env.registry)?.name,
    ).toBe('A');
    expect(stepTools().map((t) => t.id)).toContain('homothety');
  });
  it('reads a tool from text, with the reason when it cannot', () => {
    const d = draftFromText(TEXT.replace(/command chord[^]*$/u, ''), [], env.registry);
    expect(typeof d === 'string' ? d : d.name).toBe('twice');
    expect(
      draftFromText('command y(A: point)\n  result M = nothing(A)\nend', [], env.registry),
    ).toMatch(/^line 2: /u);
    expect(typeof draftFromText('A = (0, 0)', [], env.registry)).toBe('string');
    const uses = draftFromText(
      'command y(A: point, B: point)\n  result c = apollonius(A, B, 3)\nend',
      LIBRARY,
      env.registry,
    );
    expect(uses).toMatchObject({ name: 'y' });
    expect(newToolName(LIBRARY)).toBe('my_tool');
  });
});

describe('the sample picture', () => {
  it('draws what is asked for, the helpers and the results', () => {
    const s = toolSample(def('apollonius'), LIBRARY, env);
    expect(s.missing).toEqual([]);
    expect(s.inputs.primitives.map((p) => p.shape.kind)).toEqual(['point', 'point']);
    expect(s.helpers.primitives).toHaveLength(2);
    expect(s.made.primitives.map((p) => p.shape.kind)).toEqual(['circle']);
  });
  it('says which result is undefined there, and why', () => {
    const one = { ...def('apollonius') };
    const inputs = one.inputs.map((i) =>
      i.value === undefined ? i : { name: i.name, kind: i.kind },
    );
    const text = printLibrary([{ ...one, inputs }]).replace('k - 1', 'k - 2');
    const [bad] = readLibrary(text, env.registry).library;
    if (bad === undefined) throw new Error('not read');
    expect(toolSample(bad, [bad], env).missing[0]).toMatch(/^c: /u);
  });
  it('has a sample for every kind of input', () => {
    const all = readLibrary(
      `command every(A: point, l: line, c: circle, e: conic, p: polygon, k: number)
  result M = midpoint(A, foot(A, l))
end
`,
      env.registry,
    ).library;
    const s = toolSample(def('every', all), all, env);
    expect(s.inputs.primitives).toHaveLength(5);
    expect(print(editorOf(POINTS).doc)).not.toContain('every');
  });
});
