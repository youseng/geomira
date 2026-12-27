import { describe, expect, it } from 'vitest';
import { ARROW_REST_MS, LEAVE_MS, PointerLeave, PointerRest, REST_MS } from '../src/menu-hover';

/** A clock moved by hand: timers fire in order when their time comes. */
function clock() {
  let now = 0;
  const timers = new Set<{ readonly at: number; readonly f: () => void }>();
  return {
    schedule: (f: () => void, ms: number) => {
      const t = { at: now + ms, f };
      timers.add(t);
      return () => {
        timers.delete(t);
      };
    },
    pass: (ms: number) => {
      now += ms;
      for (const t of [...timers].sort((a, b) => a.at - b.at))
        if (t.at <= now && timers.delete(t)) t.f();
    },
  };
}

describe('a pointer resting on a palette button (ADR-0315)', () => {
  function rest() {
    const c = clock();
    const p = new PointerRest(c.schedule);
    let opened = 0;
    p.enter(0, 0, REST_MS, () => (opened += 1));
    return { c, p, opened: () => opened };
  }

  it('opens once it has rested, and once only', () => {
    const { c, p, opened } = rest();
    c.pass(REST_MS - 1);
    expect(opened()).toBe(0);
    c.pass(1);
    expect(opened()).toBe(1);
    p.move(40, 0);
    c.pass(10 * REST_MS);
    expect(opened()).toBe(1);
  });

  it('a pointer passing over it opens nothing: every step starts the wait again', () => {
    const { c, p, opened } = rest();
    for (let x = 6; x <= 60; x += 6) {
      c.pass(REST_MS - 1);
      p.move(x, 0);
    }
    expect(opened()).toBe(0);
    c.pass(REST_MS);
    expect(opened()).toBe(1);
  });

  it('a hand that trembles still rests', () => {
    const { c, p, opened } = rest();
    c.pass(REST_MS - 1);
    p.move(1, 1);
    c.pass(1);
    expect(opened()).toBe(1);
  });

  it('the arrow needs a shorter wait, also when the pointer comes to it from the button', () => {
    const { c, p, opened } = rest();
    expect(ARROW_REST_MS).toBeLessThan(REST_MS);
    c.pass(REST_MS - 1);
    p.pace(ARROW_REST_MS);
    p.move(9, 0);
    c.pass(ARROW_REST_MS - 1);
    expect(opened()).toBe(0);
    c.pass(1);
    expect(opened()).toBe(1);
  });

  it('leaving or pressing the button drops the wait, on the arrow too', () => {
    const { c, p, opened } = rest();
    p.stop();
    p.move(9, 9);
    p.pace(ARROW_REST_MS);
    c.pass(10 * REST_MS);
    expect(opened()).toBe(0);
  });
});

describe('a pointer leaving a menu it opened', () => {
  function leave() {
    const c = clock();
    let closed = 0;
    const p = new PointerLeave(c.schedule, () => (closed += 1));
    return { c, p, closed: () => closed };
  }

  it('closes it after a while; coming back in time keeps it', () => {
    const { c, p, closed } = leave();
    p.over('outside');
    c.pass(LEAVE_MS - 1);
    p.over('menu');
    c.pass(10 * LEAVE_MS);
    expect(closed()).toBe(0);
    p.over('outside');
    c.pass(LEAVE_MS / 2);
    p.over('outside');
    c.pass(LEAVE_MS / 2);
    expect(closed()).toBe(1);
  });

  it('a slow way across the palette to the menu does not close it', () => {
    const { c, p, closed } = leave();
    for (let i = 0; i < 9; i += 1) {
      p.over('palette');
      c.pass(LEAVE_MS - 1);
    }
    expect(closed()).toBe(0);
    c.pass(1);
    expect(closed()).toBe(1);
  });

  it('stopped, it closes nothing', () => {
    const { c, p, closed } = leave();
    p.over('outside');
    p.stop();
    c.pass(10 * LEAVE_MS);
    expect(closed()).toBe(0);
  });
});
