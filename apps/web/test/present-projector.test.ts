import { expect, it, vi } from 'vitest';
import { Connection, type Outlet } from '../src/present/projector/connection';
import { elapsedTime } from '../src/present/projector/elapsed-time';

type Opened = { window: Outlet; lost: () => void; closed: boolean };

function prepare() {
  const opened: Opened[] = [];
  const link = new Connection<string>((lost) => {
    const item: Opened = {
      window: {
        mount: {} as HTMLElement,
        current: () => !item.closed,
        close: vi.fn(),
      },
      lost: () => {
        lost(item.window);
      },
      closed: false,
    };
    opened.push(item);
    return item.window;
  });
  return {
    link,
    at: (i: number) => {
      const item = opened[i];
      if (!item) throw new Error('Expected an open window');
      return item;
    },
    opened,
  };
}

it('only a confirmed window can show private material, even after repeated calls', () => {
  const { link, at, opened } = prepare();
  const changes: string[] = [];
  const unsubscribe = link.subscribe(() => changes.push(link.read().kind));
  link.open();
  link.open();
  link.toggle('too early');
  expect(opened).toHaveLength(1);
  expect(link.read().kind).toBe('waiting');
  const first = at(0);
  first.closed = true;
  link.confirm(first.window);
  expect(link.read().kind).toBe('disconnected');
  link.open();
  link.confirm(first.window);
  first.lost();
  expect(link.read().kind).toBe('waiting');
  link.confirm(at(1).window);
  expect(changes).toEqual(['waiting', 'disconnected', 'waiting', 'showing']);
  unsubscribe();
  link.stop();
  expect(changes).toHaveLength(4);
  expect(at(1).window.close).toHaveBeenCalledOnce();
  expect(link.read().kind).toBe('single');
});

it('the frozen source survives loss and reconnection, and unfreeze consumes it once', () => {
  const { link, at } = prepare();
  link.open();
  link.confirm(at(0).window);
  link.toggle('first');
  expect(link.read().held).toBe('first');
  at(0).lost();
  expect(link.read().kind).toBe('disconnected');
  link.toggle('intermediate');
  link.open();
  link.confirm(at(1).window);
  expect(link.read().held).toBe('first');
  link.toggle('last');
  expect(link.read().held).toBeNull();
  link.toggle('another');
  link.stop();
  expect(link.read()).toMatchObject({ kind: 'single', held: null });
  at(1).lost();
  expect(link.read().kind).toBe('single');
});

it('a blocked popup can retry without entering a private state', () => {
  const link = new Connection<string>(() => null);
  link.open();
  link.open();
  expect(link.read()).toMatchObject({ kind: 'blocked', target: null, held: null });
  link.stop();
  expect(link.read().kind).toBe('single');
});

it('tracks elapsed time across minute and hour boundaries', () => {
  expect(elapsedTime(0)).toBe('00:00');
  expect(elapsedTime(59999)).toBe('00:59');
  expect(elapsedTime(60000)).toBe('01:00');
  expect(elapsedTime(3602000)).toBe('1:00:02');
});

it('waits for the blank navigation, ignores stale arrivals and guards against a cancelled opening', () => {
  const closed = vi.fn();
  const arrivals: ((outlet: Outlet | null) => void)[] = [];
  const link = new Connection<string>(() => ({
    close: closed,
    ready: (done) => {
      arrivals.push(done);
    },
  }));
  const audience: Outlet = { mount: {} as HTMLElement, current: () => true, close: vi.fn() };
  link.open();
  link.open();
  link.confirm(audience);
  link.toggle('never broadcast this');
  expect(link.read()).toMatchObject({ kind: 'opening', held: null });
  expect(arrivals).toHaveLength(1);
  link.stop();
  expect(closed).toHaveBeenCalledOnce();
  link.open();
  arrivals[0]?.(audience);
  expect(audience.close).toHaveBeenCalledOnce();
  expect(link.read().kind).toBe('opening');
  arrivals[1]?.(null);
  expect(link.read().kind).toBe('blocked');
  link.open();
  const live: Outlet = { ...audience, close: vi.fn() };
  arrivals[2]?.(live);
  expect(link.read().kind).toBe('waiting');
  link.confirm(live);
  expect(link.read().kind).toBe('showing');
  link.stop();
  expect(live.close).toHaveBeenCalledOnce();
});
