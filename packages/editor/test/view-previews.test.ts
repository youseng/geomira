import { describe, expect, it } from 'vitest';
import { viewPreviews } from '../src/views';
import { editorOf } from './helpers/editor';

function rows(...lines: string[]) {
  return viewPreviews(editorOf(lines.join('\n')));
}

describe('drawing previews and non-blocking warnings in Layers', () => {
  it('uses the same projection as Present and omits every later answer and all notes', () => {
    const previews = rows(
      '@layer reveal',
      '@layer late',
      'A=(0,0)',
      'B=(1,0)',
      'w=circle(A,B) [layers=late]',
      'd=dist(A,B) [show, layers=reveal]',
      'hint=text(A,"ANSWER") [box, layers=reveal]',
      'claim on(B,w)',
      '@view start [layers=main,-reveal] [ask="Where?"] [note="PRIVATE"]',
      '@view finish [layers=main,reveal] [note="PRIVATE"]',
    );
    const [first, second] = previews;
    expect(first?.question).toBe('Where?');
    expect(second?.question).toBe('Where?');
    expect(first?.scene.primitives.map((p) => p.name).sort()).toEqual(['A', 'B']);
    expect(second?.scene.primitives.map((p) => p.name).sort()).toEqual(['A', 'B', 'd', 'hint']);
    expect(first?.scene.claimMarks).toBeUndefined();
    expect(JSON.stringify(first)).not.toContain('ANSWER');
    expect(JSON.stringify(previews)).not.toContain('PRIVATE');
    for (const p of previews)
      expect(p.warnings).toEqual(['Unlisted layer late stays hidden in Present.']);
  });

  it('counts actual drawings, ignoring hidden, undefined, zero opacity and undrawn values', () => {
    const [empty, point, hidden] = rows(
      '@layer faint [opacity=0]',
      '@layer shown',
      'A=(0,0) [hidden]',
      'B=(1,0) [layers=faint]',
      'l=line(A,A)',
      'd=dist(A,B)',
      'C=(2,0) [layers=shown]',
      '@view start [layers=main,faint,-shown]',
      '@view point [layers=shown]',
      '@view none [layers=-main,-faint,-shown]',
    );
    expect(empty?.warnings).toEqual(['This view is empty.']);
    expect(point?.warnings).toEqual(['Unlisted layers main, faint stay hidden in Present.']);
    expect(hidden?.warnings).toEqual(['This view is empty.']);
    expect(rows('A=(0,0)')).toEqual([]);
  });

  it('compares neighbours by drawing, framing and effective question, independently of notes', () => {
    const previews = rows(
      '@layer unused',
      'A=(1,2)',
      '@view start [layers=main,unused] [ask="Why?"]',
      '@view same [layers=main,-unused] [note="Stay"]',
      '@view other [layers=main,unused] [ask="How?"]',
      '@view cleared [layers=main,unused] [ask=""]',
      '@view also [layers=main,unused]',
      '@view zoom [layers=main,unused] [viewport=0,0,80] [frame=800,600]',
      '@view wider [layers=main,unused] [viewport=0,0,80] [frame=900,600]',
      '@view last [layers=main,unused] [viewport=0,0,80] [frame=900,600]',
    );
    expect(previews.map((p) => p.warnings)).toEqual([
      [],
      ['Same drawing and question as view 1.'],
      [],
      [],
      ['Same drawing and question as view 4.'],
      [],
      [],
      ['Same drawing and question as view 7.'],
    ]);
  });

  it('warns for a draggable point only when its line or circle is hidden', () => {
    const [first, next, last] = rows(
      '@layer guides',
      '@layer frozen [locked]',
      'A=(0,0)',
      'B=(1,0)',
      'l=line(A,B) [layers=guides]',
      'w=circle(A,B) [layers=guides]',
      'P=on(l,2)',
      'Q=on(w,90)',
      'k=dist(A,B)',
      'R=on(l,k)',
      'S=on(l,3) [layers=frozen]',
      'U=on(w,45) [hidden]',
      '@view start [layers=main,-guides,frozen]',
      '@view show [layers=main,guides,frozen]',
      '@view hide [layers=-main,-guides,frozen]',
    );
    expect(first?.warnings).toEqual([
      'Dragging P can reveal hidden line l.',
      'Dragging Q can reveal hidden circle w.',
    ]);
    expect(next?.warnings).toEqual([]);
    expect(last?.warnings).toEqual([]);
  });

  it('recognizes implicit curves, copies of a drawn curve and hidden styles', () => {
    const [view] = rows(
      'A=(0,0)',
      'B=(2,0)',
      'l=line(A,B)',
      'w=circle(A,B) [hidden]',
      'P=on(line(A,B),2)',
      'Q=on(w,60)',
      'R=on(circle(B,A),30)',
      '@view start [layers=main]',
    );
    expect(view?.warnings).toEqual([
      'Dragging Q can reveal hidden circle w.',
      'Dragging R can reveal a hidden circle.',
    ]);
  });

  it('checks the image of the glider against the image of its curve', () => {
    const [view] = rows(
      'A=(0,0)',
      'B=(2,0)',
      'l=line(A,B)',
      'P=on(l,2)',
      't=reflect(A)',
      '@layer inv=image(t,main)',
      'style l* [hidden]',
      '@view start [layers=-main,inv]',
    );
    expect(view?.warnings).toEqual(['Dragging P* can reveal hidden line l*.']);
  });
});
