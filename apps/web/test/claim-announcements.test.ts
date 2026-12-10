import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { Claim } from '@geomira/kernel/document';
import type { ClaimValue } from '@geomira/claims/eval-claim';
import { ClaimAnnouncements } from '../src/claim-announcements';

const a: Claim = { id: 1, kind: 'collinear', args: [] };
const b: Claim = { ...a, id: 2 };
const yes: ClaimValue = { value: 'true', rung: 'exact over Q' };
const no: ClaimValue = { value: 'false', rung: 'exact over Q' };
const unknown: ClaimValue = { value: 'undefined', status: 'degenerate', reason: 'coincident' };

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  vi.useRealTimers();
});

it('expires each statement after three seconds and only renews a changed verdict', () => {
  const show = vi.fn();
  const history = new ClaimAnnouncements([], show);
  const both = new Map<number, ClaimValue>([
    [1, yes],
    [2, no],
  ]);
  history.accept([a], both);
  vi.advanceTimersByTime(1000);
  history.accept([a, b], both);
  vi.advanceTimersByTime(1999);
  history.accept([a, b], both);
  expect(show).toHaveBeenCalledTimes(2);
  expect(show).toHaveBeenLastCalledWith(both);
  vi.advanceTimersByTime(1);
  expect(show).toHaveBeenLastCalledWith(new Map([[2, no]]));
  both.set(2, unknown);
  history.accept([a, b], both);
  vi.advanceTimersByTime(2999);
  expect(show).toHaveBeenLastCalledWith(new Map([[2, unknown]]));
  vi.advanceTimersByTime(1);
  expect(show).toHaveBeenLastCalledWith(new Map());
  const count = show.mock.calls.length;
  history.accept([a, b], both);
  expect(show).toHaveBeenCalledTimes(count);
});

it('seeds opened claims quietly even across an immediate drag, and forgets removed statements', () => {
  const show = vi.fn();
  const history = new ClaimAnnouncements([a, b], show);
  history.seed([a], new Map([[1, yes]]));
  history.accept(
    [a, b],
    new Map([
      [1, no],
      [2, yes],
    ]),
  );
  expect(show).toHaveBeenLastCalledWith(new Map([[1, no]]));
  history.follow([b]);
  expect(show).toHaveBeenLastCalledWith(new Map());
  const edited = { ...b, kind: 'parallel' };
  history.follow([edited]);
  history.accept([edited], new Map([[2, yes]]));
  expect(show).toHaveBeenLastCalledWith(new Map([[2, yes]]));
  history.close();
  expect(vi.getTimerCount()).toBe(0);
});
